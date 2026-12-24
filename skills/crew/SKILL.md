---
name: crew
description: Splits a large job across several agents working in parallel, then checks and combines their results.
argument-hint: "[the job]"
disable-model-invocation: true
---

# Crew

Job: `$ARGUMENTS`

Several agents help when the work divides into parts that don't need each other. They hurt when it doesn't: each one costs money, starts knowing nothing, and can undo another's work.

## Is it worth it?

Good: many files with the same change, several independent questions, separate modules with an agreed interface, a second opinion that hasn't seen the first. Poor: one tangled bug, a design still moving, anything where part two needs part one.

If it's poor, say so and do it alone. Otherwise tell the person how many agents, what each does, and the rough size, before you start.

## Steps

1. **Fix what they share first.** Write the interface, names and rules, and commit that yourself.
2. **Cut by ownership.** Each file has one owner. Use a separate worktree for each agent that edits.
3. **Write each brief as if to a stranger:**
   - The result wanted, and why.
   - What it owns, and what it must not touch.
   - Facts you already have, with paths, so they aren't rediscovered.
   - The command that proves it's finished.
   - What to send back: result, evidence, doubts. Not a diary.
   - When to stop and report instead of pushing on.
4. **Start three or four at most.** More than that and checking becomes the slow part.
5. **Check work and not claims.** Read the diff and run its proof yourself. Agents report success in good faith and are sometimes wrong.
6. **Combine one at a time,** running the full checks after each.
7. **Stop the ones that are stuck.** Two failures of the same kind, or no new evidence for a while, means the brief is wrong. Fix it and start fresh.

## Limits

Set a budget for the whole job at the start and count against it. Agents don't start further agents. Only you push, publish or message people. Give each the least access it needs.

## For a second opinion

Give the same question and material, and nothing about your own view. Where two disagree, look for the fact that settles it. Don't count votes, because agents share blind spots.

## Report

What was done, what you checked yourself, what each part contributed, what didn't work, and what it cost if you can see that.

## Done when

The combined result passes the full checks in one place, and no worktree or agent is left running.
