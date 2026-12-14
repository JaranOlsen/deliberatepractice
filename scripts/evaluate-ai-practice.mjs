import {CALIBRATION_CASES, BASIC_CALIBRATION_CASES, CURRICULUM_CALIBRATION_CASES} from '../calibration/aiPracticeCases.js';
import {AI_PROTOCOL, AI_PROMPT, AI_RUBRIC, validateAttemptRequest} from '../src/js/aiPracticeProtocol.js';
import {BASE_PRACTICE, STATEMENT_TRANSLATIONS, CONTENT_REVISION} from '../src/data/index.js';
import {loadPilotCatalog} from '../server/aiPracticeContent.js';
import {createAiService} from '../server/aiPracticeService.js';
import {openEvaluationBudget, PASS_CALL_LIMIT} from './lib/ai-evaluation-budget.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash, randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const live = process.argv.includes('--live');
const option = name => { const i = process.argv.indexOf(name); return i < 0 ? null : process.argv[i + 1]; };
const suite = option('--suite') ?? 'all', passId = option('--pass-id'), output = option('--output');
const fixtures = {all: CALIBRATION_CASES, basic: BASIC_CALIBRATION_CASES, curriculum: CURRICULUM_CALIBRATION_CASES}[suite];
if (!fixtures) throw Error('Unknown suite; choose all, basic, or curriculum.');
if (live && (!/^[a-z0-9][a-z0-9-]{2,79}$/.test(passId ?? '') || !output)) throw Error('Live evaluation requires --pass-id and --output; all runs for one review pass must share its pass ID.');
if (live && (process.env.AI_PRACTICE_LIVE_ENABLED !== 'true' || !process.env.OPENAI_API_KEY)) throw Error('Local live evaluation is not configured.');
const model = process.env.AI_PRACTICE_MODEL || 'gpt-6.1-sol';
if (live && model !== 'gpt-6.1-sol') throw Error('Model has no verified evaluation budget rates.');
const loadContext = await loadPilotCatalog();
const itemLookup = new Map(Object.entries(BASE_PRACTICE).flatMap(([skillId, skill]) => Object.entries(skill.cases).flatMap(([caseId, bank]) => bank.statements.map(r => [r.id, {...r, skillId, caseId}]))));
const selection = option('--selection');
const selected = selection ? JSON.parse(readFileSync(selection, 'utf8')).flatMap(entry => (entry.languages ?? ['en', 'no']).map(languageId => {
  const fixture = entry.fixture ? CALIBRATION_CASES.find(r => r.id === entry.fixture.replace('{language}', languageId)) : null;
  const row = entry.fixture ? fixture : itemLookup.get(entry.id);
  if (!row || !['en', 'no'].includes(languageId) || (fixture && fixture.languageId !== languageId)) throw Error('Invalid selected item or language.');
  return {...row, languageId, statementId: fixture?.statementId ?? row.id,
    text: fixture?.text ?? (languageId === 'en' ? row.suggestion : STATEMENT_TRANSLATIONS.no[row.id].suggestion),
    expectedRange: Object.hasOwn(entry, 'expectedRange') ? entry.expectedRange : fixture ? fixture.provisionalRange : [4, 5]};
})) : fixtures.map(r => ({...r, expectedRange: r.provisionalRange}));
if (live && selected.length > PASS_CALL_LIMIT) throw Error('Select at most 100 utterances. Whole-library live sweeps are disabled.');
const seen = new Set();
const jobs = selected.map(row => {
  const context = loadContext(row.languageId, row.skillId, row.statementId);
  if (!context || context.revision !== CONTENT_REVISION || context.case.id !== row.caseId) throw Error('Stale or missing canonical context; rebuild content before paid testing.');
  const key = row.id + ':' + row.languageId;
  if (seen.has(key)) throw Error('Duplicate selected utterance.');
  seen.add(key);
  const request = validateAttemptRequest({...row, protocol: AI_PROTOCOL, kind: 'first', difficulty: context.difficulty,
    attemptId: randomUUID(), revision: context.revision});
  return {id: row.id, languageId: row.languageId, skillId: row.skillId, caseId: row.caseId,
    statementId: row.statementId, text: row.text, expectedRange: row.expectedRange, context, request};
});
// Every selected input and generated revision is validated before opening the budget or sending a request.
const sourceHashes = Object.fromEntries(['server/aiPracticeService.js', 'src/data/aiPracticeRubric.js', 'src/data/skillFeedback.js',
  'scripts/evaluate-ai-practice.mjs', 'scripts/lib/ai-evaluation-budget.mjs'].map(f => [f, createHash('sha256').update(readFileSync(root + f)).digest('hex')]));
if (!live) {
  const report = {mode: 'offline-fixture-validation', suite, humanValidated: false, requested: jobs.length, total: jobs.length,
    completed: true, evaluated: 0, withinProvisionalRange: null, cases: jobs.map(j => ({id: j.id, valid: true, provisionalRange: j.expectedRange}))};
  if (output) writeFileSync(output, JSON.stringify(report, null, 2) + '\n', {mode: 0o600});
  console.log(JSON.stringify(output ? {...report, cases: undefined} : report, null, 2));
} else {
  const budget = openEvaluationBudget({file: root + 'output/calibration/budgets/' + passId + '.json', passId});
  const report = {mode: 'paid-model-evaluation', passId, humanValidated: false, model, prompt: AI_PROMPT, rubric: AI_RUBRIC,
    sourceHashes, requested: jobs.length, inputs: jobs.map(({request, ...j}) => j), results: [], completed: false};
  const save = () => { report.budget = budget.snapshot(); writeFileSync(output, JSON.stringify(report, null, 2) + '\n', {mode: 0o600}); };
  console.log(JSON.stringify({selected: jobs.length, cumulativeBudget: budget.snapshot()}));
  let next = 0, stop = false;
  const service = createAiService({apiKey: process.env.OPENAI_API_KEY, enabled: true, model, loadContext,
    maxCalls: PASS_CALL_LIMIT, fetcher: budget.fetcher});
  try {
    save();
    await Promise.all(Array.from({length: 4}, async () => {
      while (!stop && next < jobs.length) {
        const job = jobs[next++];
        try {
          const result = await service.assess(job.request), score = result.result.score;
          const ok = job.expectedRange ? score !== null && score >= job.expectedRange[0] && score <= job.expectedRange[1]
            : !result.result.assessable && score === null;
          report.results.push({id: job.id, languageId: job.languageId, ...result, expectedRange: job.expectedRange, withinExpectedRange: ok});
          console.log(job.id + '/' + job.languageId + ': ' + score);
        } catch (error) {
          report.results.push({id: job.id, languageId: job.languageId, error: budget.snapshot().lastStopReason ?? error.code ?? 'evaluation_failed'});
          stop = true; process.exitCode = 1;
        }
        save();
      }
    }));
    report.completed = report.results.length === jobs.length && !report.results.some(r => r.error);
    report.withinExpectedRange = report.results.filter(r => r.withinExpectedRange).length;
    save();
    console.log(JSON.stringify({requested: jobs.length, completed: report.completed, withinExpectedRange: report.withinExpectedRange, budget: budget.snapshot()}));
  } finally { budget.close(); }
}
