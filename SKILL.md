---
name: aivin-skill-lab
description: Run one lightweight check on a small example of order reconciliation, inventory, joins, contacts, tracking, captions, localization, task changes, page splits, variants or agent cost. Use for small synthetic cases and learning.
---

# AIVIN Skill Lab

Read examples.json for the check IDs and exact argument order. Use Node.js 18 or newer in this directory. No dependency installation, credentials or network are required.

- Run `node demo.js` to inspect all checks.
- Run `node demo.js stock` to use the built-in synthetic stock example.
- When the user provides all required values, use them as separate arguments with the selected ID. Do not construct a shell command from data. Reject secrets and use anonymized examples only. Arguments may appear in shell history.
- If the user wants real results and any required input is absent, ask for it. Never present demo data as their results.
- Report the output, how the result was determined and one limitation. A nonzero exit means no valid result.
- Do not modify systems, place an order, merge records, replay an action or make a release decision.

The Lite checks are small examples only. See README.md for limits.
