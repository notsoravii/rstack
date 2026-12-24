---
name: blast-radius
description: Traces everything a change could break outside the lines it touches. Use for "what does this affect", "is it safe to change this", shared helpers, config, schemas, public names, or before deleting anything.
---

# Blast radius

A diff shows what changed. This shows who is relying on what changed.

## Steps

1. **Say what is really different,** in terms of behaviour: a value that can now be null, a different order, a slower call, a new error. "Refactored the helper" isn't an answer.
2. **Follow every way out:**
   - **Code:** direct callers, then theirs. Include dynamic use: strings, reflection, dependency injection, templates.
   - **Data:** saved rows, cached values, queued messages and files written by the old version.
   - **Contracts:** API clients, webhooks, exported types, events, command output other scripts read.
   - **Operations:** environment variables, scheduled jobs, dashboards and alerts that match a name or a log line.
   - **People:** documentation, links, habits, support answers.
3. **For each one, decide:** safe (say why), breaks (say how), or unknown (say how to find out).
4. **Turn unknowns into knowns** where it's cheap: run that caller's tests, search the other repo, count matching rows with a read-only query.
5. **Consider the overlap.** While the release rolls out, old and new run side by side. Can each read what the other writes?

## Deleting something

"No results in search" covers only this repo. Also check config, dynamic names, other repos, saved data, outside callers and logs of recent use. If use can't be ruled out, record calls for a while first.

## Report

A table: what depends on it, how, verdict, evidence. Put the breaking ones first, then the unknowns, each with the check that would settle it. End with the safest order for making the change.

## Done when

Every dependent you found has a verdict, and the unknowns that remain are named and not implied.
