---
name: observability
description: Adds the logs, metrics, traces and alerts that answer real questions about production. Use for "we can't see what's happening", logging, alerts, dashboards, service level targets, noisy paging, or before launching a service.
---

# Observability

Start from the question somebody will ask at 3 a.m. Data that answers no question costs money and hides the data that does.

## Steps

1. **Write the questions.** "Can people pay right now?" "Which customers are affected?" "What changed?" "Which dependency is slow?"
2. **See what's there.** Read existing logs, metrics and alerts. Extend the tool in use.
3. **Measure the user's journey first:** for each important action, how many, how many failed, how long it took (the 50th, 95th and 99th percentiles; an average hides the bad ones).
4. **Then the limits:** pools, queues, disk, memory, connections, quotas.
5. **Connect them.** One request id created at the edge, passed through every call and job, and in every log line. Mark deploys on the graphs.
6. **Alert on harm,** not on causes: people can't log in, the queue won't drain before the deadline.
7. **Test it.** Cause a failure in a safe environment, then find it using only what you've built.

## Log lines

One event per line, with fields and not only prose: time, level, event name, request id, who (as an id), outcome, duration. `error` means somebody should look. Log an error once, where it's handled.

Never log passwords, tokens, keys, full card numbers, session cookies or bodies that may hold personal data. Block those fields in the logger, so nobody has to remember.

Keep user ids and URLs out of metric labels. Each distinct value makes a new series, and that is how monitoring bills explode.

## An alert is ready when

Someone needs to act now, the message says what's wrong for whom, it links to first steps, and it has fired in a test. If people keep ignoring it, fix it or delete it.

## Done when

Each question from step 1 has a place where it's answered in under a minute, and you've shown that with a real or staged failure.
