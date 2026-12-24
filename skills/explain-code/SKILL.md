---
name: explain-code
description: Explains how code works, why it was built that way, and where new code belongs. Use for "how does X work", "why is it like this", "walk me through", "teach me", or before changing an unfamiliar area.
---

# Explain code

Give the reader a picture they can reason with. A tour of files in order isn't one.

## How something works

1. **Start from something a person does:** a click, a request, a scheduled time. Follow it to the end, reading the real code at each step.
2. **Confirm the parts you'd guess.** Dynamic dispatch, config and feature flags make the obvious path wrong. Run it, log it or search every caller.
3. **Explain in this order:** what it's for, the main path in five steps or fewer, the piece of state everything depends on, then the surprising parts.
4. **Point to code** as `path:line`, for the places worth opening. Skip the rest.

## Why it is that way

1. **Look for the decision:** `git log -S` or `git blame` on the odd line, the pull request, linked issues, design notes, and tests with telling names.
2. **Grade what you find.** *Written down* (quote and link it), *implied* (say from what), or *unknown*. An invented reason is worse than "nobody recorded it", because someone will rely on it.
3. **Say whether the reason still holds.** Limits disappear, and the code built around them stays.

## Where something should go

Find who already owns that data or decision. Put new code with the owner. Name the nearest existing example to copy.

## Teaching it

When the person wants to understand and not only to know, add one small thing to try: a breakpoint, a line to change, an input to run. Then ask what they'd expect. Match your words to theirs, and explain each new term once.

## Done when

The reader could predict what happens for an input you didn't mention, and knows which parts you confirmed and which you inferred.
