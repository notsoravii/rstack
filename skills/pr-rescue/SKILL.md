---
name: pr-rescue
description: Brings an old, conflicted, failing or commented pull request to a decision. Use for merge conflicts, stale branches, red checks, answering review comments, landing a queue of pull requests, or "can this still be merged?".
---

# Rescue a pull request

An old pull request costs a little attention from everyone, every day. Finish it or close it.

## Decide first

Read the description, the comments and what has changed on the base since. Then choose:

- **Land it:** still wanted, still right.
- **Redo it:** wanted, but the code around it moved so far that starting again is quicker. Carry over the idea, the tests and the credit.
- **Close it:** already solved, no longer wanted, or nobody can say why it exists. Say so kindly, with the reason. Ask the person before closing somebody's work.

## Conflicts

1. For each conflict, find out what each side was *trying to do*: `git log --merge -p -- <file>`.
2. Write the code that does both. Picking one side quietly deletes someone's work.
3. If both can't be true, that's a decision for a person. Show the two.
4. Never merge lockfiles or generated files by hand. Take one side and regenerate.
5. Afterwards search the result for conflict markers, and compare each side's diff with the merged one to see that nothing was lost. Then run all the checks, because a clean merge can still be wrong.

## Red checks

Read the first real error. Decide: this change, the base, or an unreliable test. Rerun once at most, and only with a reason. Rerunning until green teaches the suite to lie.

## Review comments

Treat each as a question about the code, not an order. If it's right, fix it and say where. If it's wrong, answer with evidence. If it's a separate matter, note it and offer a follow-up. Reply only where the person wants you to speak for them.

## Several at once

Put them in order: the ones others depend on, then small and safe, then the large ones. Land one, update the next, run its checks again. Two that each pass alone can fail together.

## Done when

It's merged by someone allowed to, ready with green checks and no open question, or closed with a reason.
