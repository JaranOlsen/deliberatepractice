// Coherence signoff is separate from reading individual bilingual items.
// Include guidance, case context and order so those edits invalidate signoff.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {BASE_PRACTICE, LANGUAGE_OVERRIDES, CASE_FORMULATION_TRANSLATIONS, STATEMENT_TRANSLATIONS} from '../src/data/index.js';
import {MASTERY_EXERCISES} from '../src/data/masteryExercises.js';
import {SKILL_FEEDBACK} from '../src/data/skillFeedback.js';
import {AI_ANCHORS} from '../src/data/aiPracticeRubric.js';
import {fingerprint} from './check-content-review.mjs';

const guideKeys = ['name', 'description', 'summary', 'marker', 'aim', 'practiceFocus', 'commonMiss'];
const guide = row => Object.fromEntries(guideKeys.map(key => [key, row[key]]));
export function currentCoherenceContent({practice = BASE_PRACTICE, overrides = LANGUAGE_OVERRIDES,
  formulations = CASE_FORMULATION_TRANSLATIONS, translations = STATEMENT_TRANSLATIONS,
  paths = MASTERY_EXERCISES, feedback = SKILL_FEEDBACK, anchors = AI_ANCHORS} = {}) {
  const current = new Map();
  // Match runtime's shared case fallback when a skill has no own translation.
  const sharedNoProfiles = {};
  for (const id of Object.keys(practice)) for (const [caseId, profile] of Object.entries(overrides.no[id]?.cases ?? {})) {
    sharedNoProfiles[caseId] ??= profile;
  }
  const noProfile = (id, caseId) => overrides.no[id]?.cases?.[caseId] ?? sharedNoProfiles[caseId];
  const add = (kind, id, payload) => {
    const key = `${kind}:${id}`;
    if (current.has(key)) throw Error(`Duplicate coherence unit: ${key}`);
    current.set(key, fingerprint(payload));
  };
  for (const [id, skill] of Object.entries(practice)) {
    add('guidance', id, {en: guide(skill), no: guide(overrides.no[id]), feedback: feedback[id], anchors: anchors[id]});
    for (const [caseId, bank] of Object.entries(skill.cases)) {
      const {statements, ...profile} = bank;
      const levels = [...new Set(statements.map(row => row.difficultyTier))];
      for (const level of levels) add('bank', `${id}:${caseId}:${level}`, {
        guidance: current.get(`guidance:${id}`), profile,
        noProfile: noProfile(id, caseId), noFormulation: formulations.no?.[caseId],
        statements: statements.filter(row => row.difficultyTier === level).map(({revision, reviewStatus, ...row}) => ({
          ...row, no: translations.no[row.id]
        }))
      });
    }
  }
  for (const {revision, scenes, ...path} of paths) {
    const skills = [...new Set(scenes.map(scene => scene.skillId))];
    const profiles = Object.fromEntries(skills.map(id => {
      const {statements, ...profile} = practice[id].cases[path.caseId];
      return [id, {profile, noProfile: noProfile(id, path.caseId), noFormulation: formulations.no?.[path.caseId]}];
    }));
    add('mastery', path.id, {path, scenes, profiles,
      guidance: Object.fromEntries(skills.map(id => [id, current.get(`guidance:${id}`)]))});
  }
  return current;
}

export function checkCoherenceCoverage(ledger, current = currentCoherenceContent()) {
  const seen = new Set(), stale = [], unknown = [], byKind = {};
  let reviewed = 0;
  for (const [key] of current) {
    const kind = key.split(':', 1)[0];
    (byKind[kind] ??= {reviewed: 0, total: 0}).total++;
  }
  for (const row of ledger.coherenceReviews ?? []) {
    const key = `${row.kind}:${row.id}`;
    if (seen.has(key)) throw Error(`Duplicate coherence review: ${key}`);
    seen.add(key);
    if (!current.has(key)) {unknown.push(key); continue;}
    if (row.review?.status === 'reviewed') {
      if (row.review.reviewedFingerprint !== current.get(key)) stale.push(key);
      else {reviewed++; byKind[row.kind].reviewed++;}
    }
  }
  const missing = [...current.keys()].filter(key => !seen.has(key));
  return {reviewed, total: current.size, remaining: current.size - reviewed, byKind, stale, unknown, missing,
    valid: ![stale, unknown, missing].some(rows => rows.length), independentClinicalApproval: false};
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const ledger = JSON.parse(readFileSync(process.argv[2] ?? 'output/audits/eft-complete-library-review-2026-12-08.json', 'utf8'));
  const result = checkCoherenceCoverage(ledger);
  console.log(JSON.stringify(result, null, 2));
  if (!result.valid) process.exitCode = 1;
}
