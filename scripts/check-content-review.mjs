// Verify recorded editorial coverage against actual content, without granting
// clinical approval. Changed wording invalidates the recorded review/recheck.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {BASE_PRACTICE,STATEMENT_TRANSLATIONS} from '../src/data/index.js';
import {MASTERY_EXERCISES} from '../src/data/masteryExercises.js';
import {BENCHMARK_BANK} from '../src/data/benchmarkBank.js';

export const fingerprint=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
export function currentReviewContent(){
 const content=new Map();
 const add=(kind,id,payload)=>{const key=`${kind}:${id}`;if(content.has(key))throw Error(`Duplicate current review item: ${key}`);content.set(key,fingerprint(payload));};
 for(const skill of Object.values(BASE_PRACTICE))for(const bank of Object.values(skill.cases))for(const row of bank.statements)
  add('focused',row.id,{en:{text:row.text,response:row.suggestion},no:{text:STATEMENT_TRANSLATIONS.no[row.id].text,response:STATEMENT_TRANSLATIONS.no[row.id].suggestion}});
 for(const path of MASTERY_EXERCISES)for(const scene of path.scenes)add('mastery',scene.id,{en:scene.en,no:scene.no});
 for(const skill of Object.values(BENCHMARK_BANK))for(const rows of Object.values(skill.levels))for(const row of rows)
  add('reference',row.id,{en:{text:row.statement,response:row.response}});
 return content;
}
export function checkReviewCoverage(ledger,current=currentReviewContent()){
 const seen=new Set(),stale=[],unrecordedChanges=[],unknown=[],byKind={};let reviewed=0;
 for(const row of ledger.items){
  const key=`${row.kind}:${row.id}`;if(seen.has(key))throw Error(`Duplicate ledger item: ${key}`);seen.add(key);
  const actual=current.get(key);if(!actual){unknown.push(key);continue;}
  const counts=byKind[row.kind]??={reviewed:0,total:0};counts.total++;
  if(row.reviews.clinical.status==='reviewed'){
   const checked=row.recheck.status==='passed_editorially'?row.recheck.reviewedFingerprint:row.reviews.clinical.reviewedFingerprint;
   if(checked!==actual)stale.push(key);else{reviewed++;counts.reviewed++;}
  }else if(row.baselineFingerprint!==actual)unrecordedChanges.push(key);
 }
 const missing=[...current.keys()].filter(key=>!seen.has(key));
 return {reviewed,total:current.size,remaining:current.size-reviewed,byKind,stale,unrecordedChanges,unknown,missing,
  valid:![stale,unrecordedChanges,unknown,missing].some(rows=>rows.length),independentClinicalApproval:false};
}
// Bilingual review has its own signoff: the earlier clinical reading does not
// count toward it, and an edit to either language invalidates its fingerprint.
export function checkLanguageReviewCoverage(ledger,current=currentReviewContent()){
 const expected=new Map([...current].filter(([key])=>key.startsWith('focused:')||key.startsWith('mastery:')));
 const seen=new Set(),stale=[],unknown=[],invalidLanguageMetadata=[];let reviewed=0;
 for(const row of ledger.items){
  if(row.kind==='reference')continue;
  const key=`${row.kind}:${row.id}`;if(seen.has(key))throw Error(`Duplicate bilingual ledger item: ${key}`);seen.add(key);
  const actual=expected.get(key);if(!actual){unknown.push(key);continue;}
  if(!row.languages?.includes('en')||!row.languages?.includes('no')){invalidLanguageMetadata.push(key);continue;}
  const review=row.reviews.languageAndEquivalence;
  if(review.status==='reviewed'){
   if(review.reviewedFingerprint!==actual)stale.push(key);else reviewed++;
  }
 }
 const missing=[...expected.keys()].filter(key=>!seen.has(key));
 return {reviewed,total:expected.size,remaining:expected.size-reviewed,stale,unknown,missing,invalidLanguageMetadata,
  valid:![stale,unknown,missing,invalidLanguageMetadata].some(rows=>rows.length),independentNativeLanguageApproval:false};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const path=process.argv[2]??'output/audits/eft-complete-library-review-2026-12-08.json';
 const ledger=JSON.parse(readFileSync(path,'utf8')),result=checkReviewCoverage(ledger),languageAndEquivalence=checkLanguageReviewCoverage(ledger);
 console.log(JSON.stringify({...result,languageAndEquivalence},null,2));if(!result.valid||!languageAndEquivalence.valid)process.exitCode=1;
}
