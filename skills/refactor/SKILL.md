---
name: refactor
description: Makes working code simpler without changing what it does. Use for "clean this up", "simplify", duplicate helpers, dead code, needless layers or noisy comments, or tidying before a feature.
---

# Refactor

The goal is less to read and less to know. A refactor that adds more lines than it removes needs a good reason.

## Steps

1. **Pin the behaviour.** Run the tests that cover this code. Where nothing covers it, add a few that record what it does today, including odd results somebody may rely on.
2. **Look for the biggest saving, in this order:**
   1. Code nobody calls. Check exports, config, reflection and other repos before deleting.
   2. Two versions of one idea. Search for the helper before believing there isn't one.
   3. Options with only one value in use, and layers with one caller.
   4. State kept in two places, or kept when it could be worked out.
   5. Branches that a better data shape removes.
   6. Names that need a comment.
3. **Change one kind of thing per step,** running the tests after each. Keep renames and moves apart from logic edits so they can be reviewed at a glance.
4. **Stop** when the next change is taste.

## Merging duplicates

Merge two pieces only if they'd change for the same reason. Code that looks alike today but answers to different people will separate again, and the shared version collects flags.

## Comments

Keep the ones that explain a reason the code can't show: an outside bug, a legal rule, a surprising measurement. Remove those that repeat the line below. When a comment says "must be called after X", see whether a type or an argument can make that true.

## Keep out

No behaviour changes, no new features, no new dependencies, no reformatting of untouched files. Note bugs you find and leave them for their own change.

## Done when

Tests give the same results as before, the diff is smaller or plainly simpler, and you can name in one sentence what a reader no longer needs to know.
