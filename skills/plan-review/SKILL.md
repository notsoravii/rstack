---
name: plan-review
description: Reviews a plan before anyone builds it, looking at scope, engineering, design and developer experience. Use for "review this plan", "poke holes in this", architecture review or before a large feature.
---

# Review a plan

Changing a plan takes minutes and changing code takes days, so be blunt here. The aim is a better plan, not a list of comments.

## Steps

1. **Read the plan and the code it touches.** Note what the plan assumes about the code, and check each assumption. Wrong assumptions are the most common serious finding.
2. **Choose lenses.** Use only those that apply, and read the matching file:

   | Lens | Applies when | File |
   |---|---|---|
   | Scope | Always | `references/scope.md` |
   | Engineering | Code changes | `references/engineering.md` |
   | Design | Someone will look at a screen | `references/design.md` |
   | Developer experience | Someone will call, install or configure it | `references/developer-experience.md` |

3. **Decide what you can.** If one option is plainly better, edit the plan and note the change. Keep questions for real choices: taste, money, scope and anything hard to undo.
4. **Ask those together.** For each: the choice, your pick, the reason, and what the other option would be better at.
5. **Write the result into the plan itself,** so the builder reads one document.

## What to add to the plan

- What already exists and will be reused.
- What was considered and left out, with the reason.
- For each new path: how it fails, whether a test covers that, and what the user sees.
- The order of work, marking what can happen side by side.
- The first step small enough to finish and check today.

## Report

Start with the verdict: ready, ready with the changes made, or not ready and why. Then list what you changed and what you need from the person. Leave out lenses that found nothing.

## Done when

Someone could start building from the plan without a meeting.
