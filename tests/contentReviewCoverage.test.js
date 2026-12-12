import test from 'node:test';
import assert from 'node:assert/strict';
import {checkLanguageReviewCoverage,fingerprint} from '../scripts/check-content-review.mjs';

test('bilingual coverage is separate from clinical review and becomes stale after either language changes',()=>{
 const pair={en:{text:'A feeling',response:'A reflection'},no:{text:'En følelse',response:'En speiling'}};
 const row={kind:'focused',id:'sample',languages:['en','no'],reviews:{clinical:{status:'reviewed'},languageAndEquivalence:{status:'not_reviewed'}}};
 const current=new Map([['focused:sample',fingerprint(pair)],['reference:source','English-only source']]);
 const ledger={items:[row,{kind:'reference',id:'source',languages:['en']}]};
 assert.deepEqual([checkLanguageReviewCoverage(ledger,current).reviewed,checkLanguageReviewCoverage(ledger,current).total],[0,1]);
 row.reviews.languageAndEquivalence={status:'reviewed',reviewedFingerprint:fingerprint(pair)};
 assert.equal(checkLanguageReviewCoverage(ledger,current).reviewed,1);
 for(const language of ['en','no']){
  const edited=structuredClone(pair);edited[language].response+=' changed';
  const result=checkLanguageReviewCoverage(ledger,new Map([...current,['focused:sample',fingerprint(edited)]]));
  assert.equal(result.valid,false);assert.equal(result.reviewed,0);assert.deepEqual(result.stale,['focused:sample']);
 }
});
