---
name: handoff
description: Saves the state of unfinished work so a fresh session or another person can continue, and restores it later. Use for "save my progress", "hand this off", "pick up where I left off", or before ending long work.
---

# Handoff

Code shows what was done. It doesn't show what was tried and dropped, what is half finished, or what comes next. Save that.

## Saving

Write `.rstack/handoff/<date>-<topic>.md`, unless the project already keeps such notes somewhere. Add `.rstack/` to the repo's local exclude file (`.git/info/exclude`), so nobody commits it by accident.

```markdown
# <Topic>, <date>
**Goal:** the result wanted, in one sentence.
**State:** branch, last commit, uncommitted files, what works, what doesn't.
**Next step:** the exact first action, with the command or file.
**Decided:** choice and reason, one line each.
**Tried and dropped:** what, and what happened. This saves the most time.
**Waiting on:** person or job, and for what.
**Check it with:** the command that shows it works.
```

Take the state from commands (`git status`, a test run) and not from recollection. Leave out secrets, tokens and customer data; say where they live.

## Restoring

1. Read the newest matching note.
2. **Compare it with reality.** Is the branch there, has it moved, do the tests still give the same result? Notes describe the past, and the code may have moved on.
3. Say in three lines: the goal, what has changed since the note, and the next step.
4. Continue with that step, unless reality has made it wrong.

## Done when

Saving: someone with only the note and the repo could start within five minutes. Restoring: you've confirmed the state yourself and begun.
