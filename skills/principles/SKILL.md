---
name: principles
description: Engineering judgment for calls the other skills don't cover. Use when weighing two designs, when a fix has failed twice, or when unsure how much to build, test or ask.
---

# Principles

Look up the one that matches the decision in front of you. They're defaults with reasons, so when the reason doesn't hold, neither does the rule.

## Before writing

- **Name the result first.** Write what will be true for the user when this is finished. Steps are easy to complete and still miss the point.
- **Settle the data, then the logic.** Most tangled code is ordinary code around a badly shaped record. Decide what is stored, who owns it and what can happen at the same time.
- **Remove first.** Dead paths and duplicate checks make every new line harder to place. Clear them before you build on top.
- **Design as if you'd always known.** When a new need arrives, ask what the code would look like had it been there from day one, and move toward that instead of bolting on a case.
- **Build rivals when there's no precedent.** Two rough versions side by side teach more than one long argument.
- **Finish fewer things.** One flow that handles empty, slow and failed states beats three that only work in the demo.

## While writing

- **Make the wrong state impossible to write down.** If a paid order always has a receipt, the type should have no room for a paid order without one.
- **Check input once, where it enters.** Past that line, trust the types. Repeated defensive checks hide which one is real.
- **Count the hops.** If a reader opens four files to learn what one call does, fold some together.
- **Make it safe to run twice.** Jobs get retried and machines stop halfway. The second run should land in the same place as the first.
- **Give each piece of shared state one writer.** Splitting the state is cheaper than locking it.
- **Move every caller, then delete the old way.** Two ways to do one thing become permanent within a month.
- **Small steps that each end working.** You always know which step broke it, and you can stop at any point.

## When stuck

- **Repair the first thing that went wrong.** A guard further down is right only if the odd value is legitimate.
- **After two failed fixes, doubt what they share.** Write that shared belief in one sentence and test it directly.
- **Build the tool.** If you're about to do something by hand for the third time, script it. The script also proves the work.

## When checking

- **Use the real thing.** Compiling isn't running, and running isn't the user seeing the right result.
- **Test what a user of the code can observe.** Tests tied to internals break on harmless changes and stay green on real ones.
- **Interrogate every number.** Ask what limited it, whether the work actually happened, and whether it repeats.

## When working with people

- **Decide what's reversible, ask about what isn't.** Waiting on a question that costs nothing to undo wastes the person's day.
- **Turn the second correction into a check.** Advice gets forgotten; a failing build doesn't.
- **Protect attention, theirs and yours.** Read the part you need, report the part they need.
