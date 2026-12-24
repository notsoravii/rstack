---
name: retro
description: Looks back over a period of work using the repo's history, and finds one or two changes worth making.
argument-hint: "[period, such as 7d or since v1.4]"
disable-model-invocation: true
---

# Retro

Period: `$ARGUMENTS` (one week if empty)

Counting commits tells you how busy it was. The useful questions are what reached users, what kept coming back, and what to do differently.

## Steps

1. **Gather:** commits, merged and still open pull requests, releases, incidents, closed issues, CI failures. Use the project's own time zone.
2. **Tell the story in five lines:** what users can do now that they couldn't before. Leave out internal work unless it enabled something.
3. **Look for patterns:**
   - The same file fixed again and again.
   - Work that was undone or redone, and what was unknown at the start.
   - Pull requests that waited longest, and for what.
   - Plans compared with what happened.
   - What went better than expected. Ask why, so it can be repeated.
4. **Check the last retro.** Were its actions done? Did they help? If not, do those before inventing new ones.
5. **Choose one or two changes,** each small enough to start this week and with a sign that it worked. Use `lock-lesson` when a check could take care of it.

## Fairness

Numbers per person mislead: large diffs can be generated, and the best week may be one deletion. Write about the work. Credit people by what they made possible. Don't guess at reasons for a quiet week.

## Output

```markdown
## <Period>
**Reached users:**
**Kept coming back:**
**Worked well, keep:**
**Last time's actions:** done / helped?
**Change next:** what, who, how we'll know.
```

Save it where the last one is, if there is one.

## Done when

Someone who was away understands the period in a minute, and at least one change has an owner.
