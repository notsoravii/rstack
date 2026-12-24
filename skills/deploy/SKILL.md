---
name: deploy
description: Releases a merged change to users, watches it and rolls back if needed. Use for "deploy this", "release", "is it live?", gradual rollouts, post-release checks, or setting up how a project deploys.
---

# Deploy

A release is finished when users have it and it's working, which is later than when the pipeline goes green.

## Before

1. **Learn how this project deploys:** its docs, CI files, hosting config. If nothing is written down, work it out, write it down, and confirm it with the person.
2. **Know what's going out.** List every change since the last release, not only yours.
3. **Know the way back,** the exact command and how long it takes. If a schema change makes going back impossible, use `db-migration` first.
4. **Write down normal:** current error rate, response time, and one business number such as orders per minute.
5. **Ask before production,** unless the request clearly covered it. Name what goes out and to where.

## During

Prefer a small share of traffic first, or a flag that can be turned off without a deploy. Schema changes that only add go before the code that needs them.

## After

1. **Confirm the version.** Ask the running system which commit it is. A green pipeline can serve an old build from a cache.
2. **Do the main thing** as a user would, and the thing that changed.
3. **Compare with normal** after five minutes and again after thirty: errors, speed, the business number, queue length.
4. **Decide.** If something is clearly worse and the cause isn't obvious in a few minutes, go back first and investigate afterwards.

## Decide the stop line beforehand

"Errors above 1% for five minutes, or any failed payment, and we roll back." Chosen in advance, it's a rule. Chosen in the moment, it's a negotiation.

## Report

What is live, where, since when, how you confirmed it, numbers before and after, and what to keep an eye on.

## Done when

The running version is the one intended, the changed path works for a real request, and the numbers have held. If nobody watched it, say "deployed, not yet confirmed".
