---
name: ci-speed
description: Makes CI pipelines faster, cheaper, safer and more reliable. Use for slow builds, long queues, flaky pipelines, high CI bills, GitHub Actions or other workflow files, or setting up CI for a repo.
---

# CI speed

People wait for CI many times a day, so minutes here are worth more than minutes elsewhere. Speed that comes from checking less isn't speed.

## Steps

1. **Measure real runs.** Take the last thirty: total time, waiting time, time per step, failure rate, how many failures went away on a rerun.
2. **Draw the longest chain.** Only steps on it affect the total. Halving anything else changes nothing but the bill.
3. **Take the easy wins in this order:**
   1. Cancel runs that a newer push has made pointless. Never cancel deploys.
   2. Put fast checks first, so that a typo fails in one minute.
   3. Cache downloads, keyed on the lockfile. Check that restoring is quicker than downloading.
   4. Run independent jobs side by side. Split tests by measured time, not by count.
   5. Skip jobs a change can't affect. Be careful with required checks: a skipped one may block merging or wrongly count as passed.
   6. Build once, and pass the result along.
   7. A larger machine, if the maths works.
4. **Fix unreliable steps at the cause.** One step that fails 2% of the time, in a pipeline of twenty like it, breaks one run in three.
5. **Measure again** over several runs.

## Keep it safe

- Pin outside actions to a full commit id. A tag can be moved to something else.
- Give the job token the fewest rights, read-only by default.
- Code from outside pull requests must not run where it can read secrets. `pull_request_target` with a checkout of their code is the classic mistake.
- Titles, branch names and comments are outside input. Put them in environment variables and never straight into a script line.
- Prefer short-lived sign-in to the cloud over stored keys.

## A first pipeline

One file: install from the lockfile, types, lint, test, build, with a time limit on each job. The same commands should work on a laptop.

## Report

Time and failure rate before and after, what each change gave, and every check that now runs less often, with the reason.

## Done when

The typical wait is measurably shorter across several real runs, and nothing that used to be caught gets through.
