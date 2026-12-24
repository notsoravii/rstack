---
name: write-spec
description: Turns a vague request into a spec another person or agent can build without asking. Use for specs, tickets, issues, PRDs or acceptance criteria, or when a request is too loose to start.
---

# Write a spec

A good spec removes decisions from the builder's path. A long one hides them. Aim for the shortest text that leaves nothing important to guess.

## Steps

1. **Read before asking.** Look at the code, existing issues and docs the request touches. Many open questions are already answered there.
2. **List what's undecided.** Mark each item: *I can decide*, *the person must decide*, or *decide while building*. Ask only the second kind, together, each with your recommendation.
3. **Write the behaviour, not the code.** Describe what someone does and what they then see. Name files and functions only when the choice is already fixed.
4. **Cover the edges that apply:** nothing there yet, too much there, slow, failed halfway, done twice, not allowed, two people at once, old data.
5. **Draw the line.** A "not included" list prevents more argument than any other section.
6. **Test the spec.** Reread it as someone new to the project. Wherever you'd have to ask, answer it.

## Template

```markdown
# <Result, in the user's words>

**Why:** the problem, who has it, and the evidence.
**Finished when:** 3 to 7 statements someone could check by using the product.

## Behaviour
Numbered steps for the main path, then each edge case and what happens.

## Limits
Speed, size, security, compatibility: only real ones, with numbers.

## Not included
## Decided
Choice, reason, who decided.
## Open
Question, your recommendation, what it blocks.
```

## Judging a "finished when" line

"Search works well" can't be checked. "Typing three letters shows matching customers within half a second, and a message with a way to clear the search when there are none" can.

## Done when

Every "finished when" line can be marked true or false without asking the author, and every open question names who can close it. File it as an issue only if the person asked for that.
