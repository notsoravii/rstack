---
name: large-change
description: Runs work too big for one diff as small, checked slices with a decision log. Use for rewrites, ports, framework or language migrations, repo-wide sweeps, or long unattended work someone reviews later.
---

# Large change

Big changes fail in the middle: half moved, nothing finished, trunk moved on. Cut the work so that stopping after any slice leaves something better than before.

## Plan

1. **Describe the end state** in a few lines, and how you'll know you're there: a count reaching zero, a folder deleted, a flag removed.
2. **Measure the size.** Search for every place affected and save the list. An estimate without a list is a guess.
3. **Do one slice by hand,** the most typical one, all the way to merged. It shows what the rest will cost.
4. **Then do the hardest one.** If the approach is going to fail, find out now.
5. **Build the tool** for the rest: a codemod, script or generator. Review the tool closely and its output by sample.
6. **Order the slices** so that each is safe alone and the old way can't come back. Add a check that blocks new uses on day one.

## Each slice

Change, run the checks, compare old and new behaviour on real input, merge, update the list. Keep it small enough to review in one sitting. Refresh from trunk before each one.

If two slices in a row need a special case, the plan is wrong. Stop and change it.

## The log

For work a person will review later, keep `.rstack/log/<topic>.tsv`, one line per decision:

```
time	decision	why	evidence	result
```

Record what you decided, not what you typed. Include what you tried and undid. It's the difference between "trust me" and "check line 14".

## Finishing

Delete the old code, the flag, the compatibility layer and the block-new-uses check if nothing is left for it to block. A migration at 95% costs more than one that never started.

## Done when

The count is zero, the old way is gone from the repo, and the full test suite passes on the merged result.
