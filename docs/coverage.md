# What rstack covers from pstack and gstack

rstack was planned by listing every skill in [pstack](https://github.com/backnotprop/pstack) and [gstack](https://github.com/garrytan/gstack), grouping them by the job they do, and writing one new skill per job. The text and tools here are our own. `node scripts/check.mjs --against <folder>` looks for passages of eight words or more shared with another repo's Markdown.

"Covers" means the same job. It doesn't mean the same steps, and gstack's own programs (its browser, its iOS bridge, its state files) aren't included.

## pstack

| pstack | rstack |
|---|---|
| poteto-mode, poteto-help, setup-pstack | `rstack` |
| the 23 principle-* skills | `principles`, one page |
| in-your-own-words, reframe | `shape-idea` |
| sharpen | `write-spec` |
| architect | `architect` |
| arena | `explore-options` |
| how, why, teach | `explain-code` |
| bro, ketchup, recall | `catch-up` |
| figure-it-out, show-me-your-work | `large-change` |
| interrogate | `plan-review`, `review` |
| blast-radius | `blast-radius` |
| tdd | `tdd` |
| typescript-best-practices | `typescript` |
| no-comments | `refactor` |
| benchmark-checklist | `performance` |
| correct, reflect, no-prose | `lock-lesson` |
| technical-writing | `docs` |
| unslop | `plain-writing` |
| swarm | `crew` |
| create-verification-skill, maintain-verification-skill, automate-me | `write-skill` |
| create-formal-verification-skill, maintain-formal-verification-skill, statechart | `formal-check` |
| triage-issue-reports, reproduce-and-fix-issues | `issue-triage`, `debug` |

## gstack

| gstack | rstack |
|---|---|
| gstack, gstack-plan, autoplan | `rstack`, `plan-review` |
| office-hours | `shape-idea` |
| spec | `write-spec` |
| plan-ceo-review, plan-eng-review, plan-design-review, plan-devex-review | `plan-review`, one lens each |
| design-consultation, design-taste | `design-system` |
| design-html, design-shotgun | `design-build` |
| design-review | `design-fix`, `ux-review` |
| design-motion | `motion` |
| review, gstack-review | `review` |
| codex, claude-code (second opinions) | `crew` |
| build-check, ship | `ship` |
| qa, qa-only, browse | `qa` |
| ios-qa, ios-fix, ios-design-review | `mobile-qa` |
| digital-twin | `resilience` |
| test-audit | `test-audit` |
| health | `health-check` |
| complexity-killer, deslop-shared-libs | `refactor` |
| benchmark | `performance` |
| benchmark-models, eval-plan | `measure` |
| land-and-deploy, setup-deploy, canary | `deploy` |
| merge-queue, landing-report, modernize | `pr-rescue` |
| port | `large-change` |
| ci-audit | `ci-speed` |
| devex-review | `dx-review` |
| scrape, skillify | `web-data` |
| document-generate, document-release, make-pdf | `docs` |
| diagram | `diagram` |
| context-save, context-restore | `handoff` |
| learn | `lock-lesson` |
| retro | `retro` |
| careful, freeze, unfreeze, guard | `guard` |
| captain, runaway-stopper | `crew` |
| write-skill | `write-skill` |

## New here

Neither source has a skill of its own for these: `security-audit`, `threat-model`, `dependencies`, `db-migration`, `api-design`, `resilience`, `observability`, `incident`, `accessibility`, `research`. `ux-review` and `design-fix` split one job in two, because "it looks wrong" and "it's confusing" need different work.

## Left out

| Skill | Why |
|---|---|
| gstack: setup-gbrain, sync-gbrain, ubicloud | Set up one particular service |
| gstack: open-gstack-browser, pair-agent, setup-browser-cookies | Control gstack's own browser |
| gstack: ios-sync, ios-clean, add-host, gstack-upgrade, plan-tune | Maintain gstack itself |
| gstack: hackernews-frontpage, and the agy, alpha, beta, auq, codex-ship, claude-ship and factory-ship entries | Examples and test files |
| gstack: gstack-openclaw-* | Copies of other gstack skills for another tool |
| pstack: make-bot-ui, setup-benny | Tied to Cursor's bots |
| pstack: ketchup-video | `catch-up` answers in text only |
