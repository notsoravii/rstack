---
name: ship
description: Takes finished work to a clean, checked pull request. Use for "ship it", "open a PR", "push this", "get this ready to merge", or when code is finished and needs to leave the machine.
---

# Ship

Make it easy for someone to say yes: a small diff, an honest description, green checks.

## Steps

1. **Look at what would go out.** `git status`, the diff against the base, untracked files. Stop for secrets, stray debug output, large files, and changes that belong to something else.
2. **Bring in the base branch** and settle conflicts by understanding both sides.
3. **Run the project's checks after that:** types, lint, tests, build. If one fails, find out whether the base fails as well. Don't open the pull request as "passing" when it isn't.
4. **Review your own diff** with the `review` skill's questions. Fix what's real.
5. **Update what the change makes untrue:** docs, changelog, version, sample config. Follow the repo's habits for each, and don't start new ones.
6. **Commit in steps that make sense** alone, in the repo's message style. Don't rewrite commits that others may have pulled.
7. **Push and open the pull request.**
8. **Watch the checks** through to a result. Fix what this change broke. Report what was already broken.

If you're on the main branch, make a new branch first, unless the person or the repo's rules say to push straight to it.

## The description

```markdown
<What changes for the user, in a sentence or two, and why.>

**How:** the idea, and anything surprising.
**Checked:** commands run and results; what was tried by hand. Screenshots if it's visible.
**Risk:** what could go wrong, how you'd notice, how to undo it.
**Not included:** what a reviewer might expect to find.
```

Reviewers read the first line and the risk. Write those best.

## Limits

Opening a pull request isn't permission to merge, release or deploy. Force-push only to your own branch, with `--force-with-lease`, and only when needed. Never skip hooks or checks to get through; if one is wrong, say so.

## Done when

The pull request is open, its checks have finished, and you've given the link and their real state.
