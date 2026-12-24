---
name: dx-review
description: Tests an SDK, API, CLI, library or its docs by using it as a newcomer. Use for onboarding friction, "is this easy to adopt?", getting-started guides, error messages, or before releasing a developer tool.
---

# Developer experience review

Read nothing you wouldn't have as a stranger. Follow the docs exactly, and write down each moment you had to stop and think.

## Steps

1. **Start clean:** an empty folder or container, no saved keys, no inside knowledge.
2. **Start the clock** at the front page. Follow the quickstart word for word. Stop when something real works.
3. **Keep a diary:** time, what you did, what you expected, what happened. Note guesses, missing steps, places you had to search elsewhere.
4. **Do the second thing:** a small change of your own. Quickstarts are often polished and the next step isn't there at all.
5. **Make the five likely mistakes:** wrong key, missing argument, wrong type, old version, no network. Judge each message: does it say what happened, why, and what to do?
6. **Ask an agent's questions as well.** Is there text a program can read, an example for each call, `--help` that's complete, output as JSON, exit codes that mean something?
7. **Look at month three:** upgrades, changelog, testing without the live service, limits, how to get help.

## Measure

- Minutes and steps to the first real result.
- Times you left the docs to find an answer.
- Errors you could solve from the message alone, out of those you met.

Compare with an earlier run or one rival, done the same way.

## Fix

Prefer changing the product over explaining it: a better default, one setup command, a clearer name, an error that includes the fix. Then the docs. Rewrite the quickstart yourself and hand it over.

## Report

The three numbers, then the stops in order with the moment you'd have given up, if any. For each: the smallest fix. Quote the exact message or line.

## Done when

You reached a working result from a clean start using only public material, or you can show exactly where that becomes impossible.
