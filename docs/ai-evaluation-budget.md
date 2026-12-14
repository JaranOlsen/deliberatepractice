# Paid content evaluation

Every bilingual pass still reads every focused pair, mastery scene, guide and feedback field. Live model evaluation is a targeted sample, normally 60–100 utterances including follow-ups and positive/negative controls. Ordinary editorial/build/database verification remains offline.

Run the offline fixture check with `npm run ai:evaluate -- --output /tmp/evaluation-offline.json`.

For paid checks, create a selection JSON array containing authored statement IDs and languages, or calibration fixture IDs:

```json
[
  {"id":"dp_empathic-evocations_case-sara_01","languages":["en","no"]},
  {"fixture":"curriculum-example-{language}-acceptable","languages":["en","no"]}
]
```

Use actual fixture IDs from `calibration/aiPracticeCases.js`. Invoke the runner with an explicit pass ID and report destination:

```sh
npm run ai:evaluate -- --live --pass-id language-011 --selection /tmp/selection.json --output /tmp/evaluation-live.json
```

All initial and follow-up runs for the same editorial pass **must use the same pass ID**. Its durable ledger is `output/calibration/budgets/<pass-id>.json`. Do not delete/reset it or choose another ID to evade the pass ceiling. The limit is **$1 and at most 100 provider requests across the entire pass**, not per invocation. Reports and budget files are local audit material; never commit secrets.

The runner validates every selected item and the generated content revision before sending any paid request. It only permits the checked `gpt-6.1-sol` model on the Responses endpoint and explicitly requests Standard/default processing. It reserves the maximum output allowance, including reasoning tokens, plus a conservative byte-level input bound and message framing. All potential input tokens are reserved at the higher cache-write rate. Concurrent outstanding requests count against the same ceiling. Requests with missing/unverifiable usage, a network failure or an unexpected model/tier retain their full reservation and stop further paid testing. Interrupted pending reservations remain in the ledger. A lock prevents two invocations from spending the same pass budget simultaneously.

Provider response/request IDs, token usage, cache reads/writes, computed costs and full model responses are recorded. Cost figures use checked published rates and are not invoices. Identical effective model requests can reuse a saved completed provider response from another budget ledger, without another API call; only the revision label is excluded from that comparison. Changed wording, context, instructions or anchors invalidate reuse. A reused result is explicitly recorded.

If the available budget cannot cover another worst-case request, finish the authorized manual/offline review and report the testing limitation. Do not spend more or repeatedly regrade merely to erase a disagreement. Broad regression after prompt/rubric/model changes needs a separately agreed scope and budget; this ordinary-pass runner never raises the $1 limit.

References checked 14 December 2026: [GPT-6.1 Sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol), [September release pricing](https://developers.openai.com/api/docs/changelog), and [Responses limits, processing tier and token usage](https://developers.openai.com/api/reference/resources/responses/methods/create).
