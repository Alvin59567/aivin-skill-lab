# AIVIN Skill Lab

## Did your agent send the same email twice?

A timeout followed by a retry can leave two tool calls and just one message. Compare three sets of provider records, including a case where the first outcome is still unknown. The free checker runs locally with Node.js 18+ and includes 12 tests.

**[Try the interactive example](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/retry?utm_source=github&utm_medium=readme&utm_campaign=retry_receipts)** · [Source and test cases](./aivin-retry-receipts/) · [Download the free skill](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/AIVIN-Retry-Receipts.zip)

## Original 11 checks

11 small checks for messy exports and release reviews. Each one runs on a few values. The examples work offline with Node.js 18+ and have no dependencies.

**[Try all 11 in your browser](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/#tools)** · [Download the offline browser kit](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/AIVIN-Lite-v2.zip)

## A payout can balance and still be wrong

Suppose the expected amounts are $90 and $50. The recorded amounts are $88 and $52. Both totals are $140.

```sh
node demo.js settle 90 88 50 52
```

```text
2 of 2 need review  /  Recorded minus expected in USD · A -2.00 / B +2.00 / combined 0.00. The errors cancel out.
```

The check converts dollar amounts to cents before comparing each pair. A zero net gap can hide a refund or fee assigned to the wrong order. Check the underlying events before changing the ledger.

## Two more cases to reproduce

```sh
node demo.js stock 22 25 12
node demo.js join "A, A, B, C" "A, A, D"
```

A shortfall of 22 units with a 25-unit minimum and 12 units per case needs three cases. The sample join produces six rows because each A on the left matches both A rows on the right.

## Run a check

Download the repository and run `node demo.js` to list field order, or use an example below. Run `node test.js` for regression checks. The included SKILL.md gives compatible agents a local workflow. No account is needed to run the code.

| Command | Free check | Interactive example & full-version video |
| --- | --- | --- |
| `node demo.js contact` | Compare two contacts | [Contact merge review](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/contact.html) · [Get Contact Merge ($7.99)](https://www.agensi.io/skills/aivin-contact-merge-flag-shared-phones-before-merging?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=contact_merge) |
| `node demo.js variant` | Check a pair of SKUs | [Product variant check](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/variant.html) · [Get Variant Collision ($7.99)](https://www.agensi.io/skills/aivin-variant-collision-and-sibling-hold?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=variant_collision) |
| `node demo.js settle` | Reconcile two orders in USD | [Order reconciliation](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/settle.html) · [Get Order Net for CSV reconciliation ($9.99)](https://www.agensi.io/skills/aivin-order-net-find-refund-errors-that-cancel-out?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=order_net) |
| `node demo.js intent` | Compare two pages for one query | [Search page split](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/intent.html) · [Get Search Query Page Split Finder ($7.99)](https://www.agensi.io/skills/aivin-search-query-page-split-finder?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=search_query) |
| `node demo.js utm` | Build a single campaign URL | [UTM link builder](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/utm.html) · [Get UTM Link Builder ($5.99)](https://www.agensi.io/skills/aivin-utm-link-builder-with-collision-checks?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=utm_link) |
| `node demo.js caption` | Estimate reading time for one cue | [Subtitle timing](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/caption.html) · [Get Subtitle Timing for SRT files ($5.99)](https://www.agensi.io/skills/aivin-subtitle-timing-and-reading-queue?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=subtitle_timing) |
| `node demo.js locale` | Compare simple named placeholders | [Translation variables](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/locale.html) · [Get Locale Placeholder Parity Check ($7.99)](https://www.agensi.io/skills/aivin-locale-placeholder-parity-check?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=locale_placeholder) |
| `node demo.js actions` | Find missing open task IDs | [Weekly action tracker](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/actions.html) · [Get Action Tracker ($6.99)](https://www.agensi.io/skills/aivin-action-tracker-for-slipped-deadlines?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=action_tracker) |
| `node demo.js stock` | Round one shortage to full cases | [Reorder planner](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/stock.html) · [Get Reorder Planner ($9.99)](https://www.agensi.io/skills/aivin-reorder-planner-for-case-packs-and-moqs?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=reorder_planner) |
| `node demo.js join` | Estimate a single-key left join | [CSV join estimator](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/join.html) · [Get CSV Join Row Explosion Estimator ($7.99)](https://www.agensi.io/skills/aivin-csv-join-row-explosion-estimator?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=csv_join) |
| `node demo.js qa` | Check one run against a cost cap | [Agent QA Pro](https://aivin-skill-lab.curvedhydrangea8.chatgpt.site/qa.html) · [Get Agent QA Pro ($19.99)](https://www.agensi.io/skills/aivin-agent-qa-pro-catch-repeated-calls-before-release?utm_source=github&utm_medium=referral&utm_campaign=skill_lab&utm_content=agent_qa_pro) |

## Scope and privacy

The code runs locally. Use fictional data. Command-line values may be visible in shell history. No URLs are fetched. The short checks do not import files, change a live system, validate ownership, assess translation quality, or certify a release. The join assumes nonempty case-sensitive keys. The timing target is designed for Latin-script captions.

## About this project

We build the free checks and sell the full Python skills on [Agensi](https://www.agensi.io/creators/alvin). The videos run those paid packages against synthetic inputs. The code here includes the free Lite checks and the standalone retry checker. The [open-source Agent QA project](https://github.com/Alvin59567/aivin-agent-qa) remains available separately.
