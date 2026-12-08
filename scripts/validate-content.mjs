import {CANONICAL_SKILL_ORDER} from "../src/data/contentMeta.js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { BENCHMARK_BANK } from "../src/data/benchmarkBank.js";
import {
  BASE_PRACTICE,
  CASE_BIBLES,
  CONTENT_REVISION,
  CONTENT_REGISTRY,
  CONTENT_REGISTRY_SUMMARY,
  EXPERIMENTAL_SKILL_IDS,
  QA_FLAG_TAXONOMY,
  REVIEW_STATUSES,
  SKILL_ORDER,
  STATEMENT_TRANSLATIONS
} from "../src/data/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, "..", "src", "data");

const errors = [];
const warnings = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

function loadJsonArtifact(fileName) {
  const targetPath = path.join(dataDir, fileName);
  assert(fs.existsSync(targetPath), `Missing artifact file: ${fileName}`);
  if (!fs.existsSync(targetPath)) return null;
  return JSON.parse(fs.readFileSync(targetPath, "utf8"));
}

const seenIds = new Set();
let translatedCount = 0;
let totalCount = 0;

SKILL_ORDER.forEach((skillId) => {
  assert(!EXPERIMENTAL_SKILL_IDS.includes(skillId), `Experimental skill leaked into production order: ${skillId}`);
  const skill = BASE_PRACTICE[skillId];
  assert(Boolean(skill), `Missing BASE_PRACTICE entry for ${skillId}`);
  assert(Object.keys(skill?.cases ?? {}).length > 0, `No available cases for ${skillId}`);
  Object.entries(skill?.cases ?? {}).forEach(([caseId, caseItem]) => {
    assert(Boolean(CASE_BIBLES[caseId]), `Missing case bible for ${caseId}`);
    assert(caseItem.statements?.length === 12 * caseItem.supportedLevels.length, `Expected 12 items per supported level for ${skillId}/${caseId}`);
    for (const level of caseItem.supportedLevels) assert(caseItem.statements.filter(item => item.difficultyTier === level).length === 12, `Incomplete ${level} bank for ${skillId}/${caseId}`);
    const registryItems = CONTENT_REGISTRY?.[skillId]?.[caseId] ?? [];
    assert(
      registryItems.length === (caseItem.statements ?? []).length,
      `Registry mismatch for ${skillId}/${caseId}: ${registryItems.length} != ${(caseItem.statements ?? []).length}`
    );
    (caseItem.statements ?? []).forEach((item) => {
      totalCount += 1;
      assert(Boolean(item.id), `Missing stable id for ${skillId}/${caseId}`);
      assert(item.revision === CONTENT_REVISION, `Revision mismatch for ${item.id}`);
      assert(!seenIds.has(item.id), `Duplicate id detected: ${item.id}`);
      seenIds.add(item.id);
      assert(typeof item.text === "string" && item.text.trim().length > 0,
        `Missing English client statement for ${item.id}`);
      assert(typeof item.suggestion === "string" && item.suggestion.trim().length > 0,
        `Missing English example response for ${item.id}`);
      const translation = STATEMENT_TRANSLATIONS.no?.[item.id];
      if (translation) {
        translatedCount += 1;
        assert(typeof translation.text === "string" && translation.text.trim().length > 0,
          `Missing Norwegian client statement for ${item.id}`);
        assert(typeof translation.suggestion === "string" && translation.suggestion.trim().length > 0,
          `Missing Norwegian example response for ${item.id}`);
      } else {
        errors.push(`Missing Norwegian translation for ${item.id}`);
      }
      if (!Array.isArray(item.criteriaTags) || item.criteriaTags.length === 0) {
        warnings.push(`No criteria tags on ${item.id}`);
      }
      if (!Array.isArray(item.riskFlags)) {
        errors.push(`Risk flags missing array shape for ${item.id}`);
      }
    });
  });
});

assert(
  translatedCount === totalCount,
  `Translation coverage mismatch: ${translatedCount}/${totalCount}`
);
assert(
  totalCount === CONTENT_REGISTRY_SUMMARY.totalItems,
  `Registry summary mismatch: runtime=${totalCount} summary=${CONTENT_REGISTRY_SUMMARY.totalItems}`
);
assert(
  QA_FLAG_TAXONOMY.length >= 8,
  `QA taxonomy looks incomplete: ${QA_FLAG_TAXONOMY.length}`
);

const benchmarkSkillIds = Object.keys(BENCHMARK_BANK);
assert(benchmarkSkillIds.length === CANONICAL_SKILL_ORDER.length, "Benchmark bank does not cover all production skills");
benchmarkSkillIds.forEach((skillId) => {
  const levels = BENCHMARK_BANK[skillId]?.levels ?? {};
  ["beginner", "intermediate", "advanced"].forEach((level) => {
    const items = levels[level] ?? [];
    assert(Array.isArray(items) && items.length > 0, `Benchmark bank missing ${skillId}/${level}`);
  });
});

const spotCheckPacket = loadJsonArtifact("contentSpotCheckPacket.json");
const blindCaseVoiceReview = loadJsonArtifact("blindCaseVoiceReview.json");
const blindCaseVoiceAnswerKey = loadJsonArtifact("blindCaseVoiceAnswerKey.json");
const blindDifficultyReview = loadJsonArtifact("blindDifficultyReview.json");
const blindDifficultyAnswerKey = loadJsonArtifact("blindDifficultyAnswerKey.json");
const acceptanceSummary = loadJsonArtifact("contentAcceptanceSummary.json");
const acceptanceChecklistPath = path.join(dataDir, "contentAcceptanceChecklist.md");

assert(fs.existsSync(acceptanceChecklistPath), "Missing artifact file: contentAcceptanceChecklist.md");

if (spotCheckPacket) {
  assert(spotCheckPacket.revision === CONTENT_REVISION, "Spot-check packet revision mismatch");
  const expectedPriority = new Map(Object.values(CONTENT_REGISTRY).flatMap(cases =>
    Object.values(cases).flat()).filter(meta => meta.reviewFocus && meta.reviewStatus !== REVIEW_STATUSES.APPROVED)
    .map(meta => [meta.id, meta]));
  const priorityItems = spotCheckPacket.priorityItems ?? [];
  assert(priorityItems.length === expectedPriority.size, "Spot-check packet priority review coverage mismatch");
  assert(new Set(priorityItems.map(item => item.id)).size === priorityItems.length, "Duplicate priority review item");
  for (const item of priorityItems) {
    const meta = expectedPriority.get(item.id);
    assert(Boolean(meta), `Unexpected priority review item: ${item.id}`);
    if (!meta) continue;
    for (const key of ['skillId', 'caseId', 'reviewStatus', 'reviewPass', 'reviewFocus']) {
      assert(item[key] === meta[key], `Priority review ${key} mismatch for ${item.id}`);
    }
    const canonical = BASE_PRACTICE[meta.skillId]?.cases[meta.caseId]?.statements.find(row => row.id === item.id);
    const translation = STATEMENT_TRANSLATIONS.no?.[item.id];
    assert(item.en?.statement === canonical?.text && item.en?.response === canonical?.suggestion,
      `Stale English priority review text for ${item.id}`);
    assert(item.no?.statement === translation?.text && item.no?.response === translation?.suggestion,
      `Stale Norwegian priority review text for ${item.id}`);
  }
  assert(spotCheckPacket.skills?.length === CANONICAL_SKILL_ORDER.length, "Spot-check packet skill coverage mismatch");
  spotCheckPacket.skills?.forEach((skillPacket) => {
    const difficulties = new Set(skillPacket.cases?.map((entry) => entry.difficulty));
    assert(difficulties.size === 3, `Spot-check packet missing difficulty coverage for ${skillPacket.skillId}`);
    skillPacket.cases?.forEach((casePacket) => {
      assert(casePacket.items?.length > 0, `Spot-check packet missing items for ${skillPacket.skillId}/${casePacket.caseId}`);
    });
  });
}

if (blindCaseVoiceReview && blindCaseVoiceAnswerKey) {
  const expectedPacketCount = CANONICAL_SKILL_ORDER.length * 3;
  assert(blindCaseVoiceReview.revision === CONTENT_REVISION, "Blind case-voice packet revision mismatch");
  assert(blindCaseVoiceReview.packets?.length === expectedPacketCount, "Blind case-voice packet count mismatch");
  assert(
    blindCaseVoiceAnswerKey.packets?.length === expectedPacketCount,
    "Blind case-voice answer-key count mismatch"
  );
  blindCaseVoiceReview.packets?.forEach((packet) => {
    assert(packet.samples?.length === 2, `Blind case-voice packet sample count mismatch for ${packet.packetId}`);
  });
}

if (blindDifficultyReview && blindDifficultyAnswerKey) {
  assert(blindDifficultyReview.revision === CONTENT_REVISION, "Blind difficulty packet revision mismatch");
  assert(blindDifficultyReview.packets?.length === CANONICAL_SKILL_ORDER.length, "Blind difficulty packet count mismatch");
  assert(
    blindDifficultyAnswerKey.packets?.length === CANONICAL_SKILL_ORDER.length,
    "Blind difficulty answer-key count mismatch"
  );
  blindDifficultyReview.packets?.forEach((packet) => {
    assert(packet.samples?.length === 3, `Blind difficulty packet sample count mismatch for ${packet.packetId}`);
  });
}

if (acceptanceSummary) {
  assert(acceptanceSummary.revision === CONTENT_REVISION, "Acceptance summary revision mismatch");
  assert(
    Object.values(acceptanceSummary.status?.reviewStatusCounts ?? {}).reduce((sum,count)=>sum+count,0) === totalCount,
    "Acceptance summary review count mismatch"
  );
  assert(
    acceptanceSummary.status?.translatedCount === translatedCount,
    "Acceptance summary translation count mismatch"
  );
}

const report = {
  revision: CONTENT_REVISION,
  totalRuntimeItems: totalCount,
  translatedCount,
  benchmarkSkillCount: benchmarkSkillIds.length,
  caseBibleCount: Object.keys(CASE_BIBLES).length,
  warnings,
  errors
};

console.log(JSON.stringify(report, null, 2));

if (errors.length > 0) {
  process.exitCode = 1;
}
