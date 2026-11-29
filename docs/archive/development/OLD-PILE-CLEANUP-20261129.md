# Old pull request cleanup — November 29, 2026

John asked to clear the old pile (Nov 29, 2026). This note records what was in it and how it was preserved.

## What was cleared
35 open pull requests numbered #278 to #331, opened October 31 to November 15, 2026, none merged: early agent-qualification records, the Partisan Media setup, the ChatGPT/OAuth newsroom experiments (dropped in favor of the Claude Central Editor and Vercel relay), the Constitution 20 gateway and budget experiments, and early newsroom operating plans. The newsroom that replaced them runs from `docs/torenthia/NEWSROOM.md`. #392 and #401 are not part of this cleanup.

## How nothing was lost
- A history-only merge (`-s ours`, no content change) makes every original head commit reachable from `main`. The exact tips are in the merge message and the table below.
- GitHub keeps each pull request's head at `refs/pull/<number>/head` after it is closed.
- 14 numbered copies of older policy docs were removed (`AGENTS 2-4.md`, `BRANCH-HANDOFF-TEMPLATE 2-6.md`, `BRANCH-LIFECYCLE 2-6.md`, `BRANCH-REPORTS-INDEX 2.md`): the follow-up recorded in [#360](branches/pr-360.md). Their bytes remain in history.
- The 426 byte-identical copies in `docs/archive/constitution/` stay. The archive integrity guard rejects deleting them (`constitution-archive.py check` fails on any deleted archive file), and removing them would need a deliberate archive-policy change and a new manifest hash.

## Branches
The 35 pull requests are closed. Their branches are removed through the reviewed cleanup in [BRANCH-DELETE-BATCH-13-14.md](BRANCH-DELETE-BATCH-13-14.md).

## Heads preserved

| PR | State | Opened | Branch | Head | Title |
| --- | --- | --- | --- | --- | --- |
| #278 | ready | 2026-11-02 | `docs/orath-agent-qualification-20261102` | `acfef9941709` | Document Orath agent qualification and unscheduled editorial candidate |
| #279 | ready | 2026-11-03 | `docs/agent-operating-philosophy-and-torenthia-identity-20261102` | `60a549c30ffc` | Preserve agent operating philosophy and clarify Torenthia naming |
| #282 | draft | 2026-11-03 | `feature/partisan-media-agent-setup-20261103` | `8d2c43a5b979` | Create Partisan Media Agent setup and qualification materials |
| #298 | ready | 2026-11-04 | `docs/rhovane-test-one-review` | `a0f209f2f7c6` | Record Rhovane Tests 01 and 02 |
| #299 | ready | 2026-11-05 | `docs/norvane-qualification-20261104` | `0910568019f0` | Record Norvane Test 01 pass (97/100) |
| #300 | ready | 2026-11-05 | `docs/corindal-political-foundation-20261104` | `cb4cc0cc1f00` | Record approved Corindal political foundation |
| #303 | draft | 2026-11-06 | `feature/scenario-trial-duty-of-refusal` | `c505d038e679` | Trial: replace narrative scenario with staged constitutional test (Duty of Refusal) |
| #304 | draft | 2026-11-07 | `feature/newsroom-chatgpt-oauth` | `9e42c3f78c89` | Add newsroom OAuth while preserving bearer access and desk isolation |
| #305 | draft | 2026-11-07 | `feature/newsroom-strict-refresh-prototype` | `4fda7e342b70` | Experimental newsroom issuer/resource: strict OAuth lifecycle and recovery |
| #306 | draft | 2026-11-07 | `fix/newsroom-github-iss-20261107` | `9069f1b47c1a` | Accept pinned GitHub issuer in isolated OAuth callbacks |
| #307 | draft | 2026-11-08 | `fix/newsroom-chatgpt-ui-locales-20261108` | `9e498326ebeb` | Allow ChatGPT ui_locales in isolated newsroom OAuth authorization |
| #308 | draft | 2026-11-08 | `fix/newsroom-mcp-server-discover-20261108` | `4553f7295b85` | Handle ChatGPT MCP server/discover in isolated read-only resource |
| #309 | draft | 2026-11-08 | `feature/newsroom-readonly-production-gate-20261108` | `afc95cc362f6` | Prepare guarded read-only newsroom OAuth production architecture (no deployment) |
| #310 | draft | 2026-11-08 | `feature/newsroom-oauth-security-review-20261108` | `9076feb2391f` | Review newsroom OAuth security and mitigate replay, revocation and quota gaps |
| #311 | draft | 2026-11-08 | `feature/newsroom-ingress-rate-boundary-20261108` | `4f08ffe4f05e` | Add fail-closed ingress rate-limit gate before OAuth quota consumption |
| #312 | draft | 2026-11-08 | `feature/newsroom-r2-readonly-s3-20261108` | `ff84cbfd8799` | Prototype bucket-scoped read-only R2 S3 access (no resource cutover) |
| #313 | draft | 2026-11-08 | `feature/newsroom-s3-resource-integration-20261108` | `dc55fa55aa43` | Integrate separate S3 read-only MCP resource candidate without native R2 binding |
| #314 | draft | 2026-11-09 | `feature/newsroom-infrastructure-completion-20261108` | `420897a51277` | Harden newsroom containment and verify the four-desk workflow |
| #315 | draft | 2026-11-09 | `feature/newsroom-readiness-20261109` | `b466ecfc81e1` | Diagnose newsroom browser-session failure and prepare launch operations |
| #316 | draft | 2026-11-09 | `feature/torenthia-newsroom-operations-launch-20261109` | `80ce22335dcc` | Editorial operations plan for Torenthia newsroom launch (Nov 11–17) |
| #317 | draft | 2026-11-09 | `feature/newsroom-security-completion-20261109` | `7cab06439c28` | Newsroom security completion: OAuth ingress isolation, redacted counters and release gates |
| #318 | draft | 2026-11-09 | `feature/newsroom-abuse-recovery-20261109` | `d7c65bea969b` | Isolate newsroom abuse costs and verify hosted emergency recovery |
| #319 | draft | 2026-11-10 | `feature/newsroom-current-acceptance-20261109` | `f9603acd867e` | Provision isolated current-candidate newsroom validation and private handoff |
| #320 | draft | 2026-11-11 | `content/torenthia-friday-beta-federal-reports-20261113` | `f3814aaeefde` | Stage Federal feature for Torenthia’s Friday newsroom beta |
| #321 | draft | 2026-11-11 | `feature/newsroom-beta-prioritized-roadmap-20261111` | `baad882a1875` | Document prioritized newsroom beta roadmap and live Editor connection blocker |
| #322 | draft | 2026-11-11 | `feature/newsroom-chatgpt-editor-gateway-20261111` | `48389be5260e` | Add isolated OAuth-protected ChatGPT Editor gateway candidate |
| #323 | draft | 2026-11-14 | `feature/torenthia-agent-workspaces-20261114` | `c4da1959bd3f` | Establish Torenthia newsroom workspaces and editorial ledger |
| #324 | draft | 2026-11-14 | `editorial/receipt-e476a4ff-cc68-4d31-bba8-33b3e754c2f0` | `ca513f19431a` | Trial the Federal newsroom receipt and editorial revision |
| #325 | draft | 2026-11-15 | `feature/torenthia-federal-managed-writer-20261114` | `247194c690e0` | Add the trusted Federal newsroom writer and inbox dry run |
| #326 | draft | 2026-11-15 | `feature/constitution20-gateway-integration-spec-20261115` | `9505d331a6ab` | Specify Constitution 20 Gateway integration and automation gates |
| #327 | draft | 2026-11-15 | `feature/constitution20-gateway-offline-adapter-20261115` | `d49990b59ba2` | Add offline-first managed Gateway pilot adapter and contract tests |
| #328 | draft | 2026-11-15 | `feature/constitution20-budget-claims-20261115` | `c19f38ae3d0f` | Add atomic budget-claim policy and offline concurrency tests |
| #329 | draft | 2026-11-15 | `feature/constitution20-managed-desk-read-20261115` | `e8286172d8c8` | Introduce desk-scoped read-only runner admission for Korda and Corindal |
| #330 | draft | 2026-11-15 | `feature/constitution20-supervised-offline-run-20261115` | `dbd97a25540a` | Compose supervised newsroom drafts through guarded Gateway offline |
| #331 | draft | 2026-11-16 | `docs/constitution20-agent-operations-plan-20261115` | `d339b5c3df18` | Define Constitution 20 managed newsroom launch and expansion operating plan |

## Content only in these branches
Several of the ready-for-review ones carry documents not on `main`: #278 (Orath qualification and queue), #279 (agent operating philosophy and Torenthia identity), #282 (Partisan Media setup), #298 and #299 (Rhovane and Norvane qualification status), #300 (Corindal political foundation). They are superseded by the running desks but remain recoverable from the preserved heads, for example `git show <head>:<path>`.
