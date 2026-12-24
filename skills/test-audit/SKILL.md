---
name: test-audit
description: Judges whether a test suite would catch real breakage, then removes, repairs or adds tests. Use for flaky or slow tests, "are these tests any good?", low trust in CI, or coverage that looks high while bugs get through.
---

# Test audit

A suite has one job: go red when the product is broken and stay green when it isn't. Coverage measures neither.

## Steps

1. **Collect facts:** total time, slowest twenty, failures on the main branch in the last month, skipped tests, bugs that reached users.
2. **Break the product on purpose.** Choose the ten behaviours that matter most. For each, change the code so it's wrong and run the suite, then restore it. Use a separate branch or worktree. What stays green is the real gap, whatever coverage says. If a mutation testing tool is installed, use it on the core module.
3. **Sort what exists:**

   | Kind | What to do |
   |---|---|
   | Fails when behaviour breaks | Keep |
   | Repeats another test | Delete one |
   | Checks calls to its own mocks | Rewrite against the result, or delete |
   | Breaks on harmless refactors | Move to the public entry point |
   | Fails now and then | Find the cause; quarantine with an owner and a date at most |
   | Snapshot nobody reads | Replace with the two facts that matter |
   | Skipped for months | Fix or delete |

4. **Fill the gaps** from step 2, worst consequence first, at the cheapest level that would catch them.
5. **Speed it up:** share expensive setup, replace waits with events, run independent files side by side, move rare slow checks to a nightly run.

## Before deleting a test

Look at why it was added. A strange one often guards an old bug. If you can't tell, break the thing it checks and see whether anything else goes red.

## Report

Behaviours that can break unnoticed, first. Then what you deleted, repaired and added, with time and failure rate before and after.

## Done when

Each important behaviour turns at least one test red when broken, and you watched it happen.
