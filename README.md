# rstack

**54 engineering skills for coding agents.** They cover the whole job: deciding what to build, building it, making it look right, finding the holes, shipping it, and keeping it running.

Each skill is one short page that says how a careful engineer would do that job, and how to know when it's finished. Only the page you need is loaded.

## Install

In Claude Code:

```text
/plugin marketplace add notsoravii/rstack
/plugin install rstack@rstack
```

Then describe your task as usual. Claude picks a skill when one fits, or you can call it by name: `/rstack:security-audit`, `/rstack:design-fix`. If you don't know which one, type `/rstack:rstack` and say what you want.

<details>
<summary>Other agents</summary>

The skills are plain Markdown in the [Agent Skills](https://agentskills.io) format, so you can copy folders from `skills/` to wherever your agent keeps its skills. Two things work only as a Claude Code plugin: the safety checks in `guard`, and the `${CLAUDE_SKILL_DIR}` paths to the bundled tools, which you'd replace with the real folder. The tools need Node.js 20 or newer and nothing else.

</details>

## The skills

### Think
| | |
|---|---|
| `rstack` | Picks the skill, or a chain of them, for your task |
| `shape-idea` | Is this worth building, and what's the smallest version? |
| `write-spec` | Turns a loose request into something anyone can build |
| `plan-review` | Finds the problems while they're still cheap |
| `architect` | Types and boundaries before logic |
| `explore-options` | Builds rivals and compares them |
| `research` | Current answers from sources you can open |
| `principles` | Judgment for everything else |

### Understand
| | |
|---|---|
| `explain-code` | How it works, and why it's like that |
| `catch-up` | What you missed, and what needs you |
| `handoff` | Stop today, continue tomorrow |

### Build
| | |
|---|---|
| `debug` | The real cause, then the fix |
| `tdd` | One failing test at a time |
| `refactor` | Same behaviour, less code |
| `large-change` | Migrations and rewrites in safe slices |
| `typescript` | Mistakes that fail to compile |
| `api-design` | Interfaces you won't regret |
| `db-migration` | Schema changes without downtime |
| `dependencies` | Catches invented and look-alike packages |
| `resilience` | Timeouts, retries, repeats and races |
| `observability` | Know what production is doing |

### Design
| | |
|---|---|
| `design-system` | A look of your own, written down |
| `design-build` | Screens with every state finished |
| `design-fix` | Finds what looks wrong and repairs it |
| `ux-review` | Finds where people get stuck |
| `accessibility` | WCAG 2.2, keyboard, contrast |
| `motion` | Animation that explains something |

### Check
| | |
|---|---|
| `review` | Real bugs in a diff, with proof |
| `security-audit` | Weaknesses someone could really use |
| `threat-model` | Attacks on a design, before it's built |
| `blast-radius` | What else this change could break |
| `qa` | Uses your product like a difficult customer |
| `mobile-qa` | The same, on phones |
| `performance` | Measure, explain, improve |
| `test-audit` | Would your tests notice? |
| `health-check` | The state of a repo, and what to fix first |

### Ship and run
| | |
|---|---|
| `ship` | From finished code to a checked pull request |
| `deploy` | Release, watch, roll back |
| `pr-rescue` | Conflicts, red checks and old branches |
| `ci-speed` | Faster and safer pipelines |
| `incident` | Stop the harm, then learn from it |
| `issue-triage` | From a pile of reports to a short list |

### Write and improve
| | |
|---|---|
| `docs` | Documentation that's true |
| `plain-writing` | Text that sounds like a person |
| `diagram` | One picture, one point |
| `dx-review` | Is your tool easy to adopt? |
| `web-data` | Data from websites, politely |
| `lock-lesson` | Makes the same mistake impossible |
| `write-skill` | Make your own |

### Only when you type them
These cost more or change how your session behaves, so Claude never starts them alone.

| | |
|---|---|
| `guard` | Risky commands need your yes, and edits stay in one folder |
| `crew` | Several agents on one large job |
| `formal-check` | Tries every order of events |
| `measure` | Which prompt, skill or model is better? |
| `retro` | What to change after this week |

## Four small tools

No packages to install. You can run them yourself:

```sh
node skills/accessibility/scripts/contrast.mjs "#6b7280" "#ffffff"
node skills/dependencies/scripts/check-packages.mjs package.json
node skills/security-audit/scripts/find-secrets.mjs . --history
node skills/guard/scripts/guard.mjs limit . src
```

Only `check-packages` uses the network: it sends package names to the public npm and PyPI registries. `find-secrets` never prints a secret in full. Everything else in rstack is text.

## What to expect

- Skills guide an agent; they don't guarantee its work. Read what it changes.
- We haven't shown that rstack gives better answers than Claude alone. In the two test cases run so far (Claude Haiku, two runs each), both scored 100% with and without it; a third case in `evals/` (`plans-safe-migration`) has not been run yet. Harder cases are welcome.
- `guard` catches common dangerous commands, not every possible one.
- `security-audit` isn't a replacement for a professional test of something important.
- About 11,000 characters of names and descriptions are loaded per session. If you have many other skills, turn off the ones you don't use.

## Working on rstack

```sh
node scripts/check.mjs
node --test tests/tools.test.mjs
claude plugin eval . --allow-tools Write,Edit,Bash --scaffold   # real, billed model runs
```

## Thanks

The idea of a full engineering toolkit made of skills comes from [gstack](https://github.com/garrytan/gstack) by Garry Tan and [pstack](https://github.com/backnotprop/pstack) by Lauren Tan, both MIT. rstack covers the same ground with its own text and tools, and adds more. See [what maps to what](docs/coverage.md) and [where the facts come from](docs/research.md).

MIT licence.
