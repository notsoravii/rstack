---
name: write-skill
description: Creates, improves or trims an agent skill and tests that it changes behaviour. Use for "make a skill", "turn this into a skill", SKILL.md files, skills that never trigger, trigger wrongly, or have grown too long.
---

# Write a skill

A skill is worth its space only if an agent does something better with it than without. So start with what goes wrong today.

## Steps

1. **Watch it fail first.** Take two or three real requests and note what an agent does without the skill. If it already does well, don't write one.
2. **Do the job once yourself,** and notice the choices that weren't obvious. Those are the content.
3. **Write the description last to first:** when to use it, in words people really type, then what it does. It's the only part always loaded, and it decides whether the rest is ever read. Stay well below 1,024 characters; under 250 leaves room for other skills.
4. **Write the body:**
   - What a capable agent wouldn't know or would get wrong. Leave out what it does anyway.
   - Steps as instructions, each with its reason when the reason isn't plain.
   - What the result looks like, and how to know it's finished.
   - The few limits that prevent harm.
5. **Move the rest out.** Details needed only sometimes go in `references/`, with a line saying when to read each. Work that must be exact goes in `scripts/`, tested.
6. **Try it** on the same requests, with and without, ideally in a fresh session. Then try requests that are close but should *not* trigger it.
7. **Cut.** Remove a section and try again. If nothing changes, it stays out.

## Folder

```text
my-skill/
  SKILL.md        name (same as the folder), description, instructions
  references/     read when needed
  scripts/        run, not read
```

## A skill for checking this project

One of the most useful skills to own is one that tells an agent how to prove that *this* project works: how to start it, sign in with a test account, reach each main feature, and what "working" looks like there. Write it by doing it once. When a check in it fails because the product changed on purpose, update the skill in the same change.

## Common faults

- Never used: the description says what it *is* and not when to use it.
- Used too often: the description is made of general words.
- Followed too literally: many capital-letter rules. Explain why, and the agent can judge the odd case.
- Goes stale: it repeats names, flags or versions that live elsewhere. Point to the source.
- Two skills fight: merge them, or give each a clear edge.

A skill runs with the user's trust. Everything it does should be plain from its description, with no hidden downloads or messages sent.

## Done when

The requests that failed now succeed, the near misses don't trigger it, and you've seen both.
