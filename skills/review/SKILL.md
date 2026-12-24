---
name: review
description: Reviews a diff for real bugs, security holes and needless complexity before it lands. Use for "review this", "look at my changes", a branch, a commit or a pull request, or as the last check after finishing work.
---

# Review

One real bug, clearly explained, is worth more than twenty remarks. Look for what would hurt someone, prove it, and leave taste alone.

## Steps

1. **Get the right diff.** Compare with the point where the branch left its base, and include uncommitted work if that's what was asked. Say what you reviewed.
2. **Learn the intent** from the request, issue or commit text. Correct code for the wrong request is a finding.
3. **Read beyond the diff.** Open each changed function whole, then its callers. Most serious bugs sit where new code meets old assumptions.
4. **Go through the questions below,** heaviest first.
5. **Try to prove yourself wrong.** For each suspicion, find the guard, test or type that makes it safe. What survives is a finding. If you can run it, run it.
6. **Report, then fix only if asked.** After fixing, check the fix the same way.

## Questions

- **Does it do what was asked,** all of it, including the edge cases?
- **What breaks for existing users?** Old data, old clients, links, config, saved state.
- **Who can do this now?** Is each new route, query and action checked on the server, for this object and not only for being signed in?
- **Where does outside input go?** SQL, shell, HTML, file paths, URLs the server fetches, model prompts.
- **What if it runs twice, halfway, late or at the same time as itself?**
- **What happens to errors?** Swallowed, retried for ever, shown raw, or returned as success?
- **Do the tests fail without the change?** A test that can't fail is worse than none, because people trust it.
- **Could it be smaller?** Unused options, a second copy of a helper, a layer with one caller.

## Report

```markdown
**Verdict:** ready / fix first / needs rethinking. One sentence.

1. **<What goes wrong, for whom>** (`path:line`)
   When: the input or situation. Result: what happens. Fix: the smallest one.
   Confidence: seen it fail / traced it in the code / suspect it.
```

Order by harm. Leave out style that a formatter handles. Say what you didn't look at. If there's nothing serious, say that and stop, because padding teaches people to ignore reviews.

## When you wrote the code

You'll read what you meant and not what's there. Start again from the diff alone, or ask the person whether they'd like a separate agent or model to review it.

## Done when

Every finding has a situation that triggers it, and every question that applies has an answer you checked.
