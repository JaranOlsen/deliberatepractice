import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {CURRICULUM_CALIBRATION_CASES, CALIBRATION_CASES} from '../calibration/aiPracticeCases.js';
import {loadPilotCatalog} from '../server/aiPracticeContent.js';
import {validateAttemptRequest, AI_PROTOCOL} from '../src/js/aiPracticeProtocol.js';
import {MASTERY_EXERCISES} from '../src/data/masteryExercises.js';
import {AI_ANCHORS} from '../src/data/aiPracticeRubric.js';

test('calibration resolves the intended bilingual case and level, including cases outside Sara',async()=>{
 const catalog=await loadPilotCatalog(), ids=new Set();
 for(const fixture of CALIBRATION_CASES){
  assert.ok(!ids.has(fixture.id));ids.add(fixture.id);
  const context=catalog(fixture.languageId,fixture.skillId,fixture.statementId);
  assert.ok(context,fixture.id);assert.equal(context.case.id,fixture.caseId);
  const input=validateAttemptRequest({...fixture,protocol:AI_PROTOCOL,kind:'first',attemptId:crypto.randomUUID(),revision:context.revision,difficulty:context.difficulty});
  assert.equal(input.caseId,context.case.id);
  if(fixture.provisionalRange)assert.ok(fixture.provisionalRange[0]<=fixture.provisionalRange[1]);
 }
 const nora=CURRICULUM_CALIBRATION_CASES.find(item=>item.id==='curriculum-strong-but-present-en-acceptable');
 assert.equal(nora.statementId,'dp_staying-in-contact-intense-affect_case-nora_easy_02');
 assert.match(catalog(nora.languageId,nora.skillId,nora.statementId).statement,/Angry, shaking/);
 for(const language of ['en','no']){
  const cases=new Set(CURRICULUM_CALIBRATION_CASES.filter(item=>item.languageId===language).map(item=>item.caseId));
  for(const id of ['case-sara','case-nina','case-nora','case-jason','case-arne'])assert.ok(cases.has(id));
  const skills=new Set(CALIBRATION_CASES.filter(item=>item.languageId===language).map(item=>item.skillId));
  assert.deepEqual([...skills].sort(),Object.keys(AI_ANCHORS).sort());
 }
});

test('offline calibration validates canonical contexts without enabling a provider or requiring credentials',()=>{
 const result=JSON.parse(execFileSync(process.execPath,['scripts/evaluate-ai-practice.mjs','--suite','curriculum'],{encoding:'utf8',env:{...process.env,OPENAI_API_KEY:'',AI_PRACTICE_LIVE_ENABLED:'false'}}));
 assert.equal(result.mode,'offline-fixture-validation');assert.equal(result.humanValidated,false);
 assert.equal(result.total,CURRICULUM_CALIBRATION_CASES.length);
 assert.ok(result.cases.every(item=>item.valid===true));
});

test('the empathy comparison path preserves one client moment across intentions and labels its scripted correction',()=>{
 const exercise=MASTERY_EXERCISES.find(item=>item.id==='mastery-sara-evenings');
 const positions=[0,2,3,4,5,6];
 for(const language of ['en','no']){
  assert.equal(new Set(positions.map(i=>exercise.scenes[i][language].text)).size,1);
  assert.equal(new Set(positions.map(i=>exercise.scenes[i].skillId)).size,6);
  assert.ok(exercise.scenes[7][language].bridge.length>80);
 }
 assert.match(exercise.scenes[7].en.bridge,/scripted possible reply/i);
 assert.match(exercise.scenes[7].en.suggestion,/correcting me/);
 assert.equal(exercise.scenes.length,12);
});
