import test from 'node:test';
import assert from 'node:assert/strict';
import {BASE_PRACTICE,STATEMENT_TRANSLATIONS} from '../src/data/index.js';
import {MASTERY_EXERCISES} from '../src/data/masteryExercises.js';
import {spokenStatement} from '../src/js/aiPracticeProtocol.js';
import {readFileSync} from 'node:fs';
import {CONTENT_ITEM_META_OVERRIDES} from '../src/data/contentReviewOverrides.js';

test('focused closing context is explicit, bilingual and omitted from spoken client dialogue',()=>{
 const rows=Object.values(BASE_PRACTICE['closing-after-emotional-work'].cases).flatMap(bank=>bank.statements);
 for(const row of rows){
  const no=STATEMENT_TRANSLATIONS.no[row.id].text;
  assert.match(row.text,/^\[(Near session end|Mid-session)[;,]/);
  assert.match(no,/^\[(Mot slutten av timen|Midt i timen)[;,]/);
  assert.equal(row.text.startsWith('[Mid-session'),no.startsWith('[Midt i timen'),row.id);
  for(const text of [row.text,no])assert.ok(!spokenStatement(text).startsWith('['),row.id);
 }
 for(const id of ['dp_closing-after-emotional-work_case-jason_11','dp_closing-after-emotional-work_case-mia_hard_05'])
  assert.ok(rows.find(row=>row.id===id).text.startsWith('[Mid-session'));
});

test('mastery session endings keep ending context when focused task-transition examples change',()=>{
 for(const exercise of MASTERY_EXERCISES){
  const scene=exercise.scenes.at(-1);
  assert.equal(scene.skillId,'closing-after-emotional-work');
  assert.ok(!scene.en.text.startsWith('[Mid-session'),exercise.id);
  assert.ok(!scene.no.text.startsWith('[Midt i timen'),exercise.id);
 }
});

test('legitimate contextual validation is not classified as a clinical failure for lacking stock vocabulary',()=>{
 const report=JSON.parse(readFileSync(new URL('../src/data/contentQualityReport.json',import.meta.url),'utf8'));
 const queue=JSON.parse(readFileSync(new URL('../src/data/contentReviewQueue.json',import.meta.url),'utf8'));
 const id='dp_empathic-affirmation-validation_case-arne_moderate_02';
 assert.ok(!report.skillPurityWarnings.some(row=>row.id===id));
 assert.ok(!queue.some(row=>row.id===id&&row.reason==='validation_missing_explicit_legitimizing_cue'));
 assert.equal(report.editorialReviewHintCount,report.editorialReviewHints.length);
});

test('new review assignments preserve the earlier criteria and risk metadata',()=>{
 const meta=CONTENT_ITEM_META_OVERRIDES['dp_self-disclosure_case-carlos_11'];
 assert.equal(meta.reviewStatus,'pending');
 assert.ok(meta.criteriaTags.includes('case_matrix_expansion'));
 const item=BASE_PRACTICE['staying-in-contact-intense-affect'].cases['case-aisha'].statements.find(row=>row.id==='dp_staying-in-contact-intense-affect_case-aisha_02');
 assert.ok(item.riskFlags.includes('self_harm'));
});
