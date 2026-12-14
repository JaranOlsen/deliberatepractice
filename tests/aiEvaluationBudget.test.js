import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {openEvaluationBudget, evaluationRequest, providerCost} from '../scripts/lib/ai-evaluation-budget.mjs';
const url = 'https://api.openai.com/v1/responses';
const body = (id = 1, size = 10) => ({model:'gpt-6.1-sol',store:false,reasoning:{effort:'low'},max_output_tokens:2500,
  instructions:'x'.repeat(size),input:[{role:'user',content:JSON.stringify({context:{revision:'v1'},id})}],text:{format:{type:'json_schema'}}});
const options = b => ({method:'POST',body:JSON.stringify(b)});
function setup(t) { const dir=fs.mkdtempSync(path.join(os.tmpdir(),'eft-budget-test-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));return dir; }
const response = usage => new Response(JSON.stringify({id:'resp_fixture',model:'gpt-6.1-sol',service_tier:'default',status:'completed',usage,output:[]}),{headers:{'x-request-id':'req_fixture'}});
const tinyUsage = {input_tokens:100,output_tokens:50,input_tokens_details:{cached_tokens:0,cache_write_tokens:0}};

test('budget accounts for cache reads, 30m/12h writes and all output tokens',()=>{
  assert.equal(providerCost({input_tokens:100,output_tokens:50,input_tokens_details:{cached_tokens:20,cache_write_tokens:40,cache_write_tokens_details:{ttl_12h_tokens:10,ttl_30m_tokens:30}}}),707);
  assert.equal(providerCost({input_tokens:1,output_tokens:0,input_tokens_details:{cached_tokens:1}}),1);
  assert.equal(providerCost({input_tokens:10,output_tokens:1,input_tokens_details:{cached_tokens:11}}),null);
  assert.equal(providerCost(null),null);
  assert.equal(providerCost({input_tokens:100,output_tokens:0,input_tokens_details:{cache_write_tokens:100}}),500);
});
test('budget rejects unsupported models, tiers, tools and oversized input before network access',()=>{
  for(const b of [{...body(),model:'other'},{...body(),service_tier:'priority'},{...body(),tools:[]},body(1,110000)])assert.throws(()=>evaluationRequest(b));
  assert.equal(evaluationRequest(body()).request.service_tier,'default');
  assert.ok(evaluationRequest(body(1,1000)).inputUpperBound>=1000);
});
test('the same pass has one exclusive durable budget',t=>{
  const file=path.join(setup(t),'pass.json'),a=openEvaluationBudget({file,passId:'language-test'});
  assert.throws(()=>openEvaluationBudget({file,passId:'language-test'}),/locked/);a.close();
  assert.throws(()=>openEvaluationBudget({file,passId:'another-pass'}),/mismatch/);
});
test('concurrent worst-case reservations cannot exceed one dollar',async t=>{
  const file=path.join(setup(t),'pass.json');let sent=0;const releases=[];
  const b=openEvaluationBudget({file,passId:'language-test',fetcher:async()=>{sent++;return new Promise(resolve=>releases.push(()=>resolve(response(tinyUsage))));}});
  const first=b.fetcher(url,options(body(1,90000))),second=b.fetcher(url,options(body(2,90000)));
  await assert.rejects(b.fetcher(url,options(body(3,90000))),/budget_exhausted/);
  assert.equal(sent,2);assert.ok(b.snapshot().accountedUsd+b.snapshot().reservedUsd<=1);
  const durable=JSON.parse(fs.readFileSync(file));assert.equal(durable.requests.filter(r=>r.status==='pending').length,2);
  releases.forEach(f=>f());await Promise.all([first,second]);assert.equal(b.snapshot().reservedUsd,0);b.close();
});
test('follow-up invocations retain spending and cannot reset the pass budget',async t=>{
  const file=path.join(setup(t),'pass.json');let sent=0;
  const fetcher=async(_url,opts)=>{sent++;const q=evaluationRequest(JSON.parse(opts.body)),n=q.inputUpperBound;return response({input_tokens:n,output_tokens:2500,input_tokens_details:{cache_write_tokens:n,cache_write_tokens_details:{ttl_12h_tokens:n,ttl_30m_tokens:0}}});};
  let b=openEvaluationBudget({file,passId:'language-test',fetcher});await b.fetcher(url,options(body(1,90000)));await b.fetcher(url,options(body(2,90000)));const spent=b.snapshot().accountedUsd;b.close();
  b=openEvaluationBudget({file,passId:'language-test',fetcher});assert.equal(b.snapshot().accountedUsd,spent);await assert.rejects(b.fetcher(url,options(body(3,90000))),/budget_exhausted/);assert.equal(sent,2);b.close();
});
test('a timeout retains the full reservation and blocks further paid calls',async t=>{
  const file=path.join(setup(t),'pass.json');let sent=0;const b=openEvaluationBudget({file,passId:'language-test',fetcher:async()=>{sent++;throw Error('timeout');}});
  const upper=evaluationRequest(body()).reserveMicroUsd/1e6;await assert.rejects(b.fetcher(url,options(body())),/timeout/);
  assert.equal(b.snapshot().accountedUsd,upper);assert.equal(b.snapshot().unknownCostCalls,1);
  await assert.rejects(b.fetcher(url,options(body(2))),/cost_unresolved/);assert.equal(sent,1);b.close();
});
test('unverifiable provider usage is charged conservatively instead of released',async t=>{
  const b=openEvaluationBudget({file:path.join(setup(t),'pass.json'),passId:'language-test',fetcher:async()=>response(null)});
  await assert.rejects(b.fetcher(url,options(body())),/unverified_provider_cost/);assert.ok(b.snapshot().accountedUsd>0);assert.equal(b.snapshot().knownCostUsd,0);b.close();
});
test('identical effective requests reuse saved provider results across passes',async t=>{
  const dir=setup(t);let sent=0;const fetcher=async()=>{sent++;return response(tinyUsage);};
  let b=openEvaluationBudget({file:path.join(dir,'one.json'),passId:'language-one',fetcher});await b.fetcher(url,options(body()));b.close();
  b=openEvaluationBudget({file:path.join(dir,'two.json'),passId:'language-two',fetcher});const q=body();q.input[0].content=JSON.stringify({context:{revision:'v2'},id:1});
  const r=await b.fetcher(url,options(q));assert.equal(r.headers.get('x-evaluation-cache'),'hit');assert.equal(sent,1);assert.equal(b.snapshot().accountedUsd,0);assert.equal(b.snapshot().reusedResults,1);b.close();
});
test('one pass is also limited to 100 paid calls',async t=>{
  const b=openEvaluationBudget({file:path.join(setup(t),'pass.json'),passId:'language-test',fetcher:async()=>response(tinyUsage)});
  for(let i=0;i<100;i++)await b.fetcher(url,options(body(i)));
  await assert.rejects(b.fetcher(url,options(body(101))),/call_limit/);assert.equal(b.snapshot().providerCalls,100);b.close();
});
test('live CLI preflight requires an explicit pass and a saved report',()=>{
  const r=spawnSync(process.execPath,['scripts/evaluate-ai-practice.mjs','--live'],{encoding:'utf8',env:{...process.env,OPENAI_API_KEY:'not-a-real-key',AI_PRACTICE_LIVE_ENABLED:'true'}});
  assert.notEqual(r.status,0);assert.match(r.stderr,/requires --pass-id and --output/);assert.doesNotMatch(r.stderr,/not-a-real-key/);
});
test('simultaneous identical requests share one provider call and retain request IDs',async t=>{
  let sent=0;const b=openEvaluationBudget({file:path.join(setup(t),'pass.json'),passId:'language-test',fetcher:async()=>{sent++;await Promise.resolve();return response(tinyUsage);}});
  const results=await Promise.all([b.fetcher(url,options(body())),b.fetcher(url,options(body()))]);
  assert.equal(sent,1);assert.equal(b.snapshot().providerCalls,1);assert.equal(b.snapshot().reusedResults,1);
  assert.equal(results[0].headers.get('x-request-id'),'req_fixture');assert.equal(results[1].headers.get('x-evaluation-cache'),'hit');b.close();
});
