import fs from 'node:fs';
import path from 'node:path';
import {createHash, randomUUID} from 'node:crypto';

export const PASS_BUDGET_USD = 1;
export const PASS_CALL_LIMIT = 100;
// Standard gpt-6.1-sol rates verified 14 December 2026. Reserve at the
// higher 12-hour cache-write rate for ALL possible input tokens.
// https://developers.openai.com/api/docs/changelog (September 2026)
// https://developers.openai.com/api/docs/models/gpt-6.1-sol
const RATES = {input: 2, cached: 0.1, write30m: 2.5, write12h: 5, output: 10};
const LIMIT = PASS_BUDGET_USD * 1e6;
const sha = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const integer = value => Number.isSafeInteger(value) && value >= 0;
const allowed = new Set(['model', 'store', 'reasoning', 'max_output_tokens', 'instructions', 'input', 'text', 'service_tier']);

export function evaluationRequest(body) {
  if (Object.keys(body).some(k => !allowed.has(k)) || body.model !== 'gpt-6.1-sol'
    || body.store !== false || !integer(body.max_output_tokens) || body.max_output_tokens < 16
    || body.max_output_tokens > 2500 || typeof body.instructions !== 'string'
    || !Array.isArray(body.input) || body.input.length !== 1
    || body.input[0].role !== 'user' || typeof body.input[0].content !== 'string'
    || Object.keys(body.input[0]).some(k => !['role', 'content'].includes(k))
    || (body.service_tier && body.service_tier !== 'default')) throw Error('unsupported_budgeted_request');
  const request = {...body, service_tier: 'default'};
  // Text-only byte-level input bound, including the JSON schema and generous
  // message framing. Do not estimate input tokens as characters / 4.
  const inputUpperBound = Buffer.byteLength(JSON.stringify(request), 'utf8') + 1024;
  if (inputUpperBound > 100000) throw Error('evaluation_input_too_large');
  const reserveMicroUsd = Math.ceil(inputUpperBound * RATES.write12h + body.max_output_tokens * RATES.output);
  const effective = structuredClone(request);
  const content = JSON.parse(effective.input[0].content);
  if (content.context) delete content.context.revision;
  effective.input[0].content = JSON.stringify(content);
  return {request, inputUpperBound, reserveMicroUsd, fingerprint: sha(effective)};
}

export function providerCost(usage) {
  if (!usage || !integer(usage.input_tokens) || !integer(usage.output_tokens)) return null;
  const input = usage.input_tokens, output = usage.output_tokens;
  const cached = usage.input_tokens_details?.cached_tokens ?? 0;
  const writes = usage.input_tokens_details?.cache_write_tokens ?? 0;
  const longWrites = usage.input_tokens_details?.cache_write_tokens_details?.ttl_12h_tokens ?? 0;
  const retentionKnown = usage.input_tokens_details?.cache_write_tokens_details !== undefined;
  const shortWrites = usage.input_tokens_details?.cache_write_tokens_details?.ttl_30m_tokens;
  if (![cached, writes, longWrites].every(integer) || cached + writes > input || longWrites > writes
    || (shortWrites !== undefined && (!integer(shortWrites) || shortWrites + longWrites !== writes))) return null;
  return Math.ceil((input - cached - writes) * RATES.input + cached * RATES.cached
    + (retentionKnown ? (writes - longWrites) * RATES.write30m + longWrites * RATES.write12h : writes * RATES.write12h)
    + output * RATES.output);
}

export function openEvaluationBudget({file, passId, fetcher = fetch}) {
  if (!/^[a-z0-9][a-z0-9-]{2,79}$/.test(passId ?? '')) throw Error('evaluation_pass_id_required');
  fs.mkdirSync(path.dirname(file), {recursive: true});
  const lock = file + '.lock';
  try { fs.mkdirSync(lock); } catch { throw Error('evaluation_budget_locked'); }
  let closed = false;
  try {
    const state = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8'))
      : {version: 1, passId, budgetUsd: PASS_BUDGET_USD, maxCalls: PASS_CALL_LIMIT, ratesPerMillion: RATES,
        pricingCheckedOn: '2026-12-14', requests: [], reuses: []};
    if (state.version !== 1 || state.passId !== passId || state.budgetUsd !== PASS_BUDGET_USD
      || state.maxCalls !== PASS_CALL_LIMIT || !Array.isArray(state.requests) || !Array.isArray(state.reuses)
      || JSON.stringify(state.ratesPerMillion) !== JSON.stringify(RATES)) throw Error('evaluation_budget_mismatch');
    for (const r of state.requests) if (!integer(r.reserveMicroUsd) || !integer(r.accountedMicroUsd)
      || r.accountedMicroUsd > r.reserveMicroUsd) throw Error('invalid_evaluation_budget');
    const accounted = () => state.requests.reduce((n, r) => n + r.accountedMicroUsd, 0);
    const pending = () => state.requests.filter(r => r.status === 'pending').reduce((n, r) => n + r.reserveMicroUsd, 0);
    if (accounted() + pending() > LIMIT || state.requests.length > PASS_CALL_LIMIT) throw Error('invalid_evaluation_budget');
    const save = () => { const tmp = file + '.' + process.pid + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(state, null, 2) + '\n', {mode: 0o600}); fs.renameSync(tmp, file); };
    const cache = new Map(), inFlight = new Map();
    for (const name of fs.readdirSync(path.dirname(file)).filter(n => n.endsWith('.json'))) {
      let old; try { old = JSON.parse(fs.readFileSync(path.join(path.dirname(file), name), 'utf8')); } catch { continue; }
      if (old.version !== 1 || !Array.isArray(old.requests)) continue;
      for (const r of old.requests) if (r.status === 'complete' && r.response?.status === 'completed'
        && r.responseSha256 === sha(r.response)) cache.set(r.fingerprint, {...r, sourcePass: old.passId});
    }
    save();
    const snapshot = () => ({passId, limitUsd: PASS_BUDGET_USD, maxCalls: PASS_CALL_LIMIT,
      providerCalls: state.requests.length, reusedResults: state.reuses.length, lastStopReason: state.lastStopReason ?? null,
      knownCostUsd: state.requests.filter(r => r.status === 'complete').reduce((n, r) => n + r.accountedMicroUsd, 0) / 1e6,
      accountedUsd: accounted() / 1e6, reservedUsd: pending() / 1e6,
      unknownCostCalls: state.requests.filter(r => r.status === 'unknown').length,
      remainingUsd: (LIMIT - accounted() - pending()) / 1e6,
      costNote: 'Provider-reported tokens at checked rates, rounded up per request; not an invoice. Unknown requests retain their full upper bound.'});
    const budgetFetch = async (url, options) => {
      if (closed) throw Error('evaluation_budget_closed');
      if (String(url) !== 'https://api.openai.com/v1/responses' || options?.method !== 'POST') throw Error('unsupported_budgeted_endpoint');
      const {request, inputUpperBound, reserveMicroUsd, fingerprint} = evaluationRequest(JSON.parse(options.body));
      if (inFlight.has(fingerprint)) await inFlight.get(fingerprint);
      const prior = cache.get(fingerprint);
      if (prior) {
        state.reuses.push({fingerprint, sourcePass: prior.sourcePass ?? passId, responseId: prior.response.id, at: new Date().toISOString()}); save();
        return new Response(JSON.stringify(prior.response), {status: 200, headers: {'Content-Type': 'application/json', 'x-evaluation-cache': 'hit'}});
      }
      const block = reason => { state.lastStopReason = reason; save(); throw Error(reason); };
      if (state.requests.some(r => r.status === 'unknown')) block('evaluation_cost_unresolved');
      if (state.requests.some(r => r.fingerprint === fingerprint && r.status !== 'complete')) block('evaluation_request_unresolved');
      if (state.requests.length >= PASS_CALL_LIMIT) block('evaluation_call_limit');
      if (accounted() + pending() + reserveMicroUsd > LIMIT) block('evaluation_budget_exhausted');
      const row = {id: randomUUID(), fingerprint, startedAt: new Date().toISOString(), inputUpperBound,
        maxOutputTokens: request.max_output_tokens, reserveMicroUsd, accountedMicroUsd: 0, status: 'pending'};
      state.requests.push(row); save(); // Durable reservation BEFORE network access.
      let release;
      inFlight.set(fingerprint, new Promise(resolve => { release = resolve; }));
      try {
        const response = await fetcher(url, {...options, body: JSON.stringify(request)});
        row.httpStatus = response.status; row.requestId = response.headers.get('x-request-id');
        let data; try { data = await response.clone().json(); } catch {}
        const cost = providerCost(data?.usage);
        if (!response.ok || cost === null || cost > reserveMicroUsd || data?.model !== request.model
          || (data.service_tier && data.service_tier !== 'default')
          || data.usage.input_tokens > inputUpperBound || data.usage.output_tokens > request.max_output_tokens) throw Error('unverified_provider_cost');
        row.usage = data.usage; row.responseId = data.id; row.accountedMicroUsd = cost;
        row.status = 'complete'; row.completedAt = new Date().toISOString();
        row.response = data; row.responseSha256 = sha(data); save();
        if (data.status === 'completed') cache.set(fingerprint, {...row, sourcePass: passId});
        return response;
      } catch (error) {
        row.status = 'unknown'; row.accountedMicroUsd = reserveMicroUsd;
        row.error = 'cost_unknown_reservation_retained'; save();
        throw error;
      } finally { inFlight.delete(fingerprint); release(); }
    };
    return {fetcher: budgetFetch, snapshot, close() { if (!closed) { closed = true; fs.rmdirSync(lock); } }};
  } catch (error) { fs.rmdirSync(lock); throw error; }
}
