import {CALIBRATION_CASES, BASIC_CALIBRATION_CASES, CURRICULUM_CALIBRATION_CASES} from '../calibration/aiPracticeCases.js';
import {AI_PROTOCOL, validateAttemptRequest} from '../src/js/aiPracticeProtocol.js';
import {loadPilotCatalog} from '../server/aiPracticeContent.js';
import {createAiService} from '../server/aiPracticeService.js';
import {writeFileSync} from 'node:fs';

const live = process.argv.includes('--live');
const option = name => {const i=process.argv.indexOf(name);return i<0?null:process.argv[i+1];};
const suite=option('--suite')??'all';
const fixtures={all:CALIBRATION_CASES,basic:BASIC_CALIBRATION_CASES,curriculum:CURRICULUM_CALIBRATION_CASES}[suite];
if(!fixtures)throw new Error('Unknown suite; choose all, basic, or curriculum.');
if (live && (process.env.AI_PRACTICE_LIVE_ENABLED !== 'true' || !process.env.OPENAI_API_KEY)) {
  console.error('Live evaluation needs OPENAI_API_KEY and AI_PRACTICE_LIVE_ENABLED=true. It makes paid requests.'); process.exit(1);
}
const loadContext = await loadPilotCatalog();
const service = createAiService({apiKey: process.env.OPENAI_API_KEY, enabled: live, loadContext,
  model: process.env.AI_PRACTICE_MODEL || 'gpt-6.1-sol', maxCalls: fixtures.length});
const rows = [];
for (const fixture of fixtures) {
  const context = loadContext(fixture.languageId, fixture.skillId, fixture.statementId);
  if (!context) throw new Error(`Missing canonical content: ${fixture.id}`);
  if(context.case.id!==fixture.caseId)throw new Error(`Fixture case mismatch: ${fixture.id}`);
  const input = validateAttemptRequest({...fixture, protocol: AI_PROTOCOL, kind: 'first',difficulty:context.difficulty,
    attemptId: crypto.randomUUID(), revision: context.revision});
  if (!live) {rows.push({id: fixture.id, valid: true, provisionalRange: fixture.provisionalRange}); continue;}
  let response;
  try {response=await service.assess(input);}
  catch(error){
    // Record only the service's sanitized failure code. Stop instead of sending
    // the remaining suite through a rejected credential or unavailable provider.
    rows.push({id:fixture.id,error:error.code??'evaluation_failed'});
    console.error(`${fixture.id}: ${error.code??'evaluation_failed'}`);
    process.exitCode=1;break;
  }
  const score = response.result.score;
  const withinProvisionalRange = fixture.provisionalRange ? score !== null && score >= fixture.provisionalRange[0]
    && score <= fixture.provisionalRange[1] : !response.result.assessable && score === null;
  rows.push({id: fixture.id, ...response, withinProvisionalRange, provisionalRange: fixture.provisionalRange});
  console.error(`${fixture.id}: ${score} (${withinProvisionalRange?'within':'outside'} provisional range)`);
}
const report={mode: live ? 'paid-model-evaluation' : 'offline-fixture-validation',suite,humanValidated: false,
  note:'Provisional labels require independent human review; agreement is not proof of competency validity.',
  requested:fixtures.length,total:rows.length,completed:rows.length===fixtures.length&&!rows.some(row=>row.error),
  evaluated:live?rows.filter(row=>!row.error).length:0,
  withinProvisionalRange:live?rows.filter(row=>row.withinProvisionalRange).length:null,cases:rows};
const output=option('--output');
if(output){writeFileSync(output,JSON.stringify(report,null,2)+'\n',{mode:0o600});console.log(JSON.stringify({...report,cases:undefined,output},null,2));}
else console.log(JSON.stringify(report,null,2));
