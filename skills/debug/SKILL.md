---
name: debug
description: Finds the real cause of a bug, crash, flaky test or wrong result, then fixes it there. Use for errors, stack traces, "it stopped working", "why does this happen", and whenever a fix is about to be guessed.
---

# Debug

A guessed fix that seems to work is the worst outcome: the cause is still there and now it's hidden. Find the first place reality differed from what the code expected.

## Steps

1. **Make it happen.** Get one command or click path that shows the problem, and note how often it fails. If you can't reproduce it, collect more facts (logs, versions, exact input, time) before touching code.
2. **Read the whole error.** First error, not last. Then the line it names, and the caller.
3. **Ask what changed.** Recent commits, dependency and config changes, data, environment. If it used to work, `git bisect` finds the commit without any theory.
4. **Narrow by halves.** Pick a point midway between good input and bad output, and look at the real value there. Repeat on the bad half.
5. **State one cause as a sentence that could be wrong:** "the cache returns the previous user's record because the key has no user id". Predict something you haven't looked at yet, then look.
6. **Fix it where it starts.** Search for other callers with the same fault.
7. **Prove it.** The reproduction now passes. Take the fix out and it fails again; put it back. Keep the reproduction as a test.

## If it's flaky

Run it many times and record the rate, because "passed twice" isn't evidence. Suspect, in order: shared state between tests, waiting by time instead of by event, order, clocks and time zones, real network, and a genuine race in the product. Retrying hides the last one.

## If you're stuck

After two failed fixes, stop. Write down what both assumed and test that. Then check the things nobody checks: is this the code that's running, the right environment, the right database, a stale build?

## While you work

Change one thing at a time. Remove your extra logging at the end. Don't widen a timeout, swallow an exception or add a retry unless you can say why that is the true fix.

## Report

Cause, evidence, fix, how you proved it, and where else the same fault was or could be.

## Done when

You can explain why it failed *and* why it sometimes didn't.
