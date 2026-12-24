---
name: tdd
description: Builds or fixes behaviour test-first, in short red-green steps. Use for TDD, "write the test first", pinning down a fixed bug, or any rule that is easy to state as input and expected output.
---

# Test-driven development

A test written first says what you want before you know how you'll do it. It also proves that the test can fail, which a test written afterwards never does.

Leave this skill when the behaviour is mostly visual, when the design is still unknown, or when setting up the test costs far more than the change. Say so and verify another way.

## Each step

1. **Choose the next smallest behaviour.** Name it as a sentence about the result: `rejects a transfer larger than the balance`.
2. **Write one test through the public entry point.** Use real collaborators where they're fast. Replace only what is slow, random or outside your control: network, clock, payment provider.
3. **Run it and read the failure.** It has to fail because the behaviour is missing. A typo or a failed import proves nothing.
4. **Write the plainest code that passes.**
5. **Run the nearby tests as well.**
6. **Tidy while green:** names, duplication, shape. Behaviour stays the same.

For a bug, step 2 is the bug itself: the reported input and the result the reporter expected.

## Choosing cases

Start with the normal case, then the boundaries: zero, one, many, the limit and one past it, empty, repeated, wrong order, not allowed. Stop when a new test would pass without any new code, unless it records a rule somebody might break.

## Never

Don't weaken, skip or delete a failing test to get to green. If the test is wrong, say why, and change it as a separate, visible step.

## Done when

Every behaviour asked for has a test you saw fail and then pass, and the wider suite still passes. Report the command and its result.
