---
name: docs
description: Writes and repairs documentation that matches the code, from README to runbook to changelog. Use for missing or stale docs, setup guides, release notes, architecture notes, decision records, or "document this".
---

# Docs

People read documentation when they're stuck. Get them moving, and make sure that what it says is true today.

## Choose one kind

| The reader wants to | Write | It contains |
|---|---|---|
| Learn it from nothing | Tutorial | One path that always works, no options |
| Get one job done | How-to | Steps, starting from where they are |
| Look something up | Reference | Every option, same shape each time |
| Understand it | Explanation | Reasons, limits, the wider picture |
| Fix it at night | Runbook | Symptom, check, exact command, who to call |
| Know why it was chosen | Decision record | Situation, choice, alternatives, consequences |
| Know what changed | Changelog | What users will notice, grouped, newest first |

Mixing kinds is why most docs are hard to use. Split them and link.

## Steps

1. **Read the code and run it.** Never document from memory or from the old docs.
2. **Write for one reader** and say what they need to have already.
3. **Put the answer first,** background after.
4. **Run every command and example** you include, from a clean start. Paste real output.
5. **Search for what your change made untrue:** old names, flags, screenshots, versions, in every file.
6. **Check the links.**

## README

What it is and who it's for, in one sentence. What it looks like. The fewest steps to a working result. Then links. Badges and history can wait.

## Changelog

Turn commits into effects: "Exports no longer time out for large accounts", not "refactor export worker". Breaking changes go first, each with what to do. Give credit where the project does.

## If it should be a PDF or a page

Write it as Markdown first and convert with a tool the project already has. Then look at the result, because page breaks, wide tables and code blocks go wrong without warning.

## Done when

You followed the document exactly as written and it worked, and nothing nearby contradicts it.
