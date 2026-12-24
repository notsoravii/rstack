---
name: health-check
description: Gives an honest overview of a repo's condition and ranks what to fix first. Use for "how healthy is this codebase", taking over a project, technical debt, "what should I clean up?", or due diligence.
---

# Health check

The question behind this is nearly always "what should we do about it?" Answer that, with a short ranked list. A score alone helps nobody.

## Steps

1. **Try to run it as a newcomer.** Clone, install, start, test, using only the README. Note every place you got stuck. This says more than any metric.
2. **Run the project's own checks:** types, lint, tests, build, dependency audit. Record results and times. Don't add tools.
3. **Ask the history.** Which files change most? Which change together? Which appear in bug fixes? Files that are large, changed often *and* often fixed are where care pays.
4. **Read those files,** and one typical feature from top to bottom.
5. **Look at each area for one or two facts:**
   - Can it be released and rolled back easily?
   - Would anyone notice if production broke?
   - Are dependencies supported, and how far behind?
   - Is anything known by only one person?
   - Are there obvious security holes? (For depth, use `security-audit`.)
   - What's dead: flags, routes, packages, folders?
6. **Rank by cost of leaving it,** against the effort to fix. Ugly code that nobody touches can wait for ever.

## Report

```markdown
**In short:** two sentences someone non-technical would understand.
**Working well:** what to protect.
**Fix first:** up to five. What it costs today, evidence, first step, rough effort.
**Leave alone:** what looks bad and doesn't matter, and why.
**Not checked:**
```

If an earlier report exists, compare with it: what improved, what slipped.

## Done when

The team could pick up the first item tomorrow, and each claim points to a command, file or commit.
