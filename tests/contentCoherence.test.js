import test from 'node:test';
import assert from 'node:assert/strict';
import {currentCoherenceContent, checkCoherenceCoverage} from '../scripts/check-content-coherence.mjs';

const sample = () => ({
  practice: {skill: {name: 'Skill', summary: 'Guide', cases: {client: {id: 'client', history: 'History', statements: [
    {id: 'one', difficultyTier: 'easy', text: 'Client', suggestion: 'Response', revision: 'old', reviewStatus: 'pending'}
  ]}}}},
  overrides: {no: {skill: {name: 'Ferdighet', summary: 'Veiledning', cases: {client: {history: 'Historie'}}}}},
  formulations: {no: {}}, translations: {no: {one: {text: 'Klient', suggestion: 'Svar'}}},
  feedback: {skill: {en: {target: 'Attend'}}}, anchors: {skill: {5: 'Fits'}},
  paths: [{id: 'path', caseId: 'client', revision: 'old', scenes: [
    {id: 'first', skillId: 'skill', en: {text: 'First'}}, {id: 'second', skillId: 'skill', en: {text: 'Second'}}
  ]}]
});
const ledgerFor = (current, status) => ({coherenceReviews: [...current].map(([key, fp]) => {
  const split = key.indexOf(':');
  return {kind: key.slice(0, split), id: key.slice(split + 1), review: {status, reviewedFingerprint: fp}};
})});

test('inventory does not credit unread banks or paths as reviewed', () => {
  const current = currentCoherenceContent(sample()), ledger = ledgerFor(current, 'not_reviewed');
  const result = checkCoherenceCoverage(ledger, current);
  assert.equal(result.valid, true);
  assert.equal(result.reviewed, 0);
  assert.equal(result.remaining, 3);
  assert.throws(() => checkCoherenceCoverage({coherenceReviews: [...ledger.coherenceReviews, ledger.coherenceReviews[0]]}, current), /Duplicate/);
  assert.equal(checkCoherenceCoverage({coherenceReviews: []}, current).valid, false);
});

test('a guidance edit invalidates both guidance and dependent bank/path signoffs', () => {
  const input = sample(), current = currentCoherenceContent(input), ledger = ledgerFor(current, 'reviewed');
  input.practice.skill.summary = 'Changed clinical guidance';
  const result = checkCoherenceCoverage(ledger, currentCoherenceContent(input));
  assert.equal(result.reviewed, 0);
  assert.equal(result.stale.length, 3);
  assert.equal(result.valid, false);
});

test('path order changes invalidate only path review; revision labels do not', () => {
  const input = sample(), current = currentCoherenceContent(input), ledger = ledgerFor(current, 'reviewed');
  input.paths[0].revision = 'new';
  input.practice.skill.cases.client.statements[0].revision = 'new';
  assert.equal(checkCoherenceCoverage(ledger, currentCoherenceContent(input)).reviewed, 3);
  input.paths[0].scenes.reverse();
  const result = checkCoherenceCoverage(ledger, currentCoherenceContent(input));
  assert.deepEqual(result.stale, ['mastery:path']);
  assert.equal(result.reviewed, 2);
});

test('a shared Norwegian case edit invalidates a dependent skill with no own case override', () => {
  const input = sample();
  input.practice = {first: {name: 'First', cases: {}}, ...input.practice};
  input.overrides.no.first = {name: 'Første', cases: {client: {history: 'Felles historie'}}};
  delete input.overrides.no.skill.cases;
  const current = currentCoherenceContent(input), ledger = ledgerFor(current, 'reviewed');
  input.overrides.no.first.cases.client.history = 'Endret felles historie';
  const result = checkCoherenceCoverage(ledger, currentCoherenceContent(input));
  assert.deepEqual(result.stale, ['bank:skill:client:easy', 'mastery:path']);
  assert.equal(result.byKind.guidance.reviewed, 2);
});
