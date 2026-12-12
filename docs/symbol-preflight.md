---
title: MT4 and MT5 copier symbol mapping — runnable Node.js worksheet
description: Compare broker symbol names locally before a copier demo. Detect ambiguous suffixes and missing names with a dependency-free Node.js example.
---

# Check copier symbol names before a demo trade

[Español](symbol-preflight-es.md) · [Português](symbol-preflight-pt.md)

Two brokers can use `EURUSD`, `EURUSD.a` or `mEURUSD` for related instruments. A name match alone cannot establish that their contracts, quote currencies or lot units are equivalent. This small Node.js worksheet creates a review list before you configure an MT4 or MT5 copier.

It runs locally on Windows, macOS or Linux with Node.js 20+. No npm install, API key, account connection or trade is needed. It does not configure the copier.

## Run the example

From a checkout of [NodeCopier](https://github.com/MetaRPC/NodeCopier):

```bash
node examples/symbol-preflight.cjs examples/symbols.demo.json
```

The fixture produces these results:

| Master | Follower candidates | Result |
| --- | --- | --- |
| EURUSD | EURUSD, EURUSD.a | `ambiguous` — choose only after reviewing both contracts |
| GBPUSD | GBPUSD.a | `review_candidate` — name similarity only |
| USDJPY | USDJPY | `exact_name` — contract review still required |
| XAUUSD | none | `no_name_match` — GOLD is not assumed to be equivalent |

Even an exact name remains ambiguous when another suffix/prefix candidate exists. Every row has `requiresSpecificationReview: true`; no candidate is automatically selected. An exit code of zero means the worksheet ran successfully, **not** that copying is safe or ready.

## Compare your exported names

Create a UTF-8 JSON file containing two arrays:

```json
{
  "master": ["EURUSD", "XAUUSD"],
  "follower": ["EURUSD.a", "GOLD"]
}
```

Run the same command with your file path. Each list must contain 1–250 names. The worksheet trims outer whitespace, removes identical duplicates and compares names case-insensitively for prefix/suffix suggestions. It does not recognize broker aliases or consult live specifications. Invalid inputs return a nonzero exit code instead of silently dropping names. Keep credentials and account identifiers out of this file; they are not used.

## What to verify next

1. Identify the underlying instrument at each broker. Compare contract size, quote and settlement currencies, lot units and trading permissions.
2. Check minimum/maximum volume and volume step. Identical lot numbers can represent different exposure. Use the [sizing guide](sizing.md) for the copier settings actually supported by this SDK.
3. Configure and inspect the intended symbol mapping using the supported server/control-panel workflow. This worksheet is not a mapping upload or a new SDK method.
4. On disposable demo accounts, open one small master trade and inspect the follower symbol and volume. Close it and confirm both account histories. Then test pause/resume and rejection logs using the [lifecycle recipes](recipes.md).

For a browser worksheet, use [symbol mapping](https://mrpc.pro/tools/symbol-mapping?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_symbol_preflight_dec02&utm_content=node_en_symbols). To choose a setup, see [MT4/MT5 copier options](https://mrpc.pro/start/copier?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_symbol_preflight_dec02&utm_content=node_en_setup).

MetaRPC supplies developer APIs and hosted software. We do not invest or manage customer funds. Hosted terminals and running copiers can incur service charges even with broker demo accounts; the local worksheet itself makes no service request.

## Verification

```bash
node --test tests/symbol-preflight.test.js
```

These are offline fixture and CLI tests, not evidence of live broker execution. See [dated demo results and the acceptance checklist](testing.md) for the separate trading tests.
