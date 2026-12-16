# MetaRPC Node.js / TypeScript Trade Copier SDK

Authenticate, configure a master–follower relationship, inspect its state, pause and remove it.

**[Documentation](https://metarpc.github.io/NodeCopier/) · [Quickstart](https://metarpc.github.io/NodeCopier/quickstart/) · [Authentication](https://metarpc.github.io/NodeCopier/authentication/) · [API reference](https://metarpc.github.io/NodeCopier/reference/)**

**Check access before copying.** [List your copiers with Node.js](https://mrpc.pro/sdks/node?lang=en&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_en#copier) using a server-side API key. [Preview the Node.js REST request](https://livecodes.io/?mode=result&config=https://raw.githubusercontent.com/MetaRPC/MetaRPC/0243b5b48ba2d9336d17efe451fc492f5b6d1d2a/request-lab/livecodes.json&htmlAttrs=data-lab%3D%22copy--javascript%22) without a key. An empty list can be valid. Listing configurations does not start copying or submit orders.

In VS Code, use the [read-only JavaScript snippet](https://github.com/MetaRPC/MetaRPC/tree/main/editor) `mrpc-copier` to check the copier list. It prints only the HTTP status.

<details>
<summary>Read-only guide in 16 languages</summary>

[English](https://mrpc.pro/sdks/node?lang=en&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_en#copier) · [Русский](https://mrpc.pro/sdks/node?lang=ru&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_ru#copier) · [中文](https://mrpc.pro/sdks/node?lang=zh&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_zh#copier) · [日本語](https://mrpc.pro/sdks/node?lang=ja&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_ja#copier) · [한국어](https://mrpc.pro/sdks/node?lang=ko&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_ko#copier) · [Español](https://mrpc.pro/sdks/node?lang=es&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_es#copier) · [हिन्दी](https://mrpc.pro/sdks/node?lang=hi&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_hi#copier) · [Français](https://mrpc.pro/sdks/node?lang=fr&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_fr#copier) · [العربية](https://mrpc.pro/sdks/node?lang=ar&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_ar#copier) · [Português](https://mrpc.pro/sdks/node?lang=pt&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_pt#copier) · [ไทย](https://mrpc.pro/sdks/node?lang=th&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_th#copier) · [বাংলা](https://mrpc.pro/sdks/node?lang=bn&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_bn#copier) · [اردو](https://mrpc.pro/sdks/node?lang=ur&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_ur#copier) · [Tiếng Việt](https://mrpc.pro/sdks/node?lang=vi&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_vi#copier) · [Türkçe](https://mrpc.pro/sdks/node?lang=tr&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_tr#copier) · [Bahasa Indonesia](https://mrpc.pro/sdks/node?lang=id&utm_source=github&utm_medium=referral&utm_campaign=sdk_quickstarts&utm_content=nodecopier_id#copier)

</details>

## Install from source

Requires Node.js 20+ and npm.

```bash
git clone https://github.com/MetaRPC/NodeCopier.git
cd NodeCopier
npm ci
npm run build
npm test
```

## First request

Set `MRPC_API_KEY` to your real owner API key in your environment, then run:

```bash
node examples/list.js
```

This List example is read-only: no account creation or trades. 

## Authentication

Every SDK call sends `ApiKey` (`apikey` in gRPC metadata). The gRPC body also carries `user_key`; the header does not replace it. `TRIAL` is not an owner key. Read the [verified transport contract](https://metarpc.github.io/NodeCopier/authentication/).

## Plan an MT4 or MT5 copier integration

Use these free resources before connecting disposable demo accounts:

- [Choose your setup and review service costs](https://mrpc.pro/start/copier?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_sdk_setup_nov17&utm_content=nodecopier_readme_setup) — compare the control-panel workflow with SDK integration. Hosted terminals and running copiers are billed separately, including on broker demo accounts.
- [Check follower lot sizing](https://mrpc.pro/tools/copier-sizing?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_sdk_setup_nov17&utm_content=nodecopier_readme_sizing) — preview requested volume and broker minimum/maximum/step conflicts. This is a worksheet, not a broker quote or a guarantee of equal financial risk.
- [Review symbol mapping](https://mrpc.pro/tools/symbol-mapping?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_sdk_setup_nov17&utm_content=nodecopier_readme_symbols) — compare symbol names, then verify the actual contract specifications with each broker before copying.
- [Work through the migration checklist](https://mrpc.pro/guides/copier-migration?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_sdk_setup_nov17&utm_content=nodecopier_readme_migration) — validate sizing, one demo opening and closing, pause/resume and rejection logs before moving an integration.

These tools do not place trades or connect your accounts. MetaRPC provides developer APIs and hosted software; we do not manage or invest customer funds. Use this SDK's quickstart and recipes for the actual API calls.

## Demo workflow and troubleshooting

**Why is a paused copier showing pending orders as enabled?** A dashboard should show the current pause state separately from the rule for pending orders. In the [offline Node-RED flow in 16 languages](https://github.com/MetaRPC/MetaRPC/tree/main/node-red), press **Trade Copier · GetCopier** in the English flow. The sample reports both `paused: true` and `copyPendingOrders: true`. It never contacts a broker.

### Offline JavaScript ticket-precision check

After the source installation above, run `node examples/exact-ticket-logs.js`.
The [complete example](examples/exact-ticket-logs.js) sends a fixture through a
loopback WebSocket and the actual SDK parser. It demonstrates why `JSON.parse`
can round a large unquoted broker ticket, and verifies that the SDK preserves
nested tickets as strings while volumes remain numbers. Its `ticketText` helper
rejects unsafe JavaScript numbers rather than pretending to recover lost digits.
No real credentials, MetaRPC requests or broker trades are used.

Start with the read-only example above, then use disposable demo accounts for a copying test. The [lifecycle recipes](https://metarpc.github.io/NodeCopier/recipes/) show the SDK workflow; [position sizing](https://metarpc.github.io/NodeCopier/sizing/) explains the settings, and [troubleshooting](https://metarpc.github.io/NodeCopier/troubleshooting/) covers rejected trades and uncertain outcomes.

### MT5 error 10019 · Why did the follower request 100 lots?

In the [recorded demo](https://mrpc.pro/tutorials/console/copier-troubleshooting?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_lessons_dec16&utm_content=nodecopier_en_errors), the master opened 0.01 lots. The follower requested 100 lots and received `TRADE_RETCODE_NO_MONEY`. Check the follower’s sizing rule and available margin before retrying. A request can pass the volume checks and still be rejected.

[Follow the setup](https://mrpc.pro/tutorials/console/copier-gui?lang=en&utm_source=github&utm_medium=referral&utm_campaign=copier_lessons_dec16&utm_content=nodecopier_en_setup) and match the master and follower tickets in Results. Verify both the opening fill and the close on each account. [See the exact video chapters and read-only notebook previews in 16 languages](https://github.com/MetaRPC/MetaRPC/blob/main/copier-lab/mt5-error-10019.md).

- [Open the control panel](https://mrpc.pro/my) to inspect your account pair and trade results.
- [Pricing](https://mrpc.pro/?lang=en&utm_source=github&utm_medium=referral&utm_campaign=sdk_readme_pricing&utm_content=nodecopier_en#pricing) — hosted terminals and copying can incur service charges, including on broker demo accounts. Demo funds are not MetaRPC service credit.

## Scope and verification

cTrader Spotware demo ↔ MT5 and TradeLocker HEROFX demo ↔ MT5 acceptance passed in both directions on November 10, 2026: five sizing modes, pause/resume, live/persisted logs and API-key errors. See the [provider guide](https://metarpc.github.io/NodeCopier/providers/) and [dated results](https://metarpc.github.io/NodeCopier/testing/).

MT4 FreshForex-Demo and MT5 MetaQuotes-Demo acceptance passed on November 10, 2026: opens/closes, five sizing modes, pause/resume, live/persisted logs and API-key failures. See the [separate broker test evidence](https://metarpc.github.io/NodeCopier/testing/).

Core operations: start · list · pause · remove. Advanced server features are distinguished from the supported wrapper surface. Review legacy replication examples before using them with disposable demos. Standard tests need no broker credentials.

See [testing and contributing](https://metarpc.github.io/NodeCopier/testing/) for the regression suite, demo checklist and Pages build. Edit `docs/`; generated `site/` output is not source.
