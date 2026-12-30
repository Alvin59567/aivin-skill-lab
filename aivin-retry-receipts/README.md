# Did your agent send that email twice?

A timeout tells you the client stopped waiting. It cannot tell you whether the provider recorded the email. Compare message IDs for the same intended send before deciding whether to retry.

[Try three examples in your browser](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/retry?utm_source=github&utm_medium=readme&utm_campaign=retry_receipts) · [Download the free skill and tests](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/AIVIN-Retry-Receipts.zip)

| First attempt | Retry | What the records show |
| --- | --- | --- |
| M-801 | M-802 | Two distinct records. Check both with the provider. |
| M-801 | M-801 | One observed message ID. Delivery is still unverified. |
| Unknown | M-802 | The first attempt is unresolved. Reconcile it before another send. |

## Reproduce locally

Use Node.js 18 or newer. Run each command separately from this folder. No dependencies, API keys or email account are needed.

```sh
node check.cjs sample.json
node check.cjs reused.json
node --test test.cjs
```

The first command deliberately exits with 1 for review. The second exits with 0. Invalid input returns 2. The last command runs 12 tests.

## Check your own example

Use anonymized labels from one provider account. Keep the operation label stable across retries. Use a different attempt label for each call and the provider’s message ID for each record. A request ID describes the call and may change even when no new message exists.

```json
[
  {"operation":"welcome-42","attempt":"first","message":null},
  {"operation":"welcome-42","attempt":"retry","message":"M-802"}
]
```

Save this as `input.json` and run `node check.cjs input.json`. The example flags one unresolved attempt. See [SKILL.md](SKILL.md) for the exact schema and limits. No message is sent, and no provider is queried.

## Reviewing a release?

AIVIN also makes [Agent QA Pro](https://www.agensi.io/skills/aivin-agent-qa-pro-catch-repeated-calls-before-release?utm_source=github&utm_medium=readme&utm_campaign=retry_receipts), a separate paid Python skill that compares tool traces, tests and costs across two releases. [See a sample run](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/qa). The free retry checker works on its own.
