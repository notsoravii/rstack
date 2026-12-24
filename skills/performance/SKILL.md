---
name: performance
description: Measures, explains and improves speed, memory or cost with evidence. Use for "it's slow", page load, slow queries, high memory or cloud bills, benchmarks, load tests, or checking a claim that something got faster.
---

# Performance

People are bad at guessing where time goes, and so are models. Measure, change one thing, measure again.

## Steps

1. **Define slow.** For whom, doing what, on which device or data size, and what would be good enough? Without a target you can't finish.
2. **Reproduce it under real conditions:** a production build, realistic data, a slow phone and network if that's who complains.
3. **Record a baseline.** At least five runs, noting the middle and the spread. If the spread is larger than the gain you hope for, fix the measurement first.
4. **Find where the time goes** with a profiler, trace, query plan or network view. Look for the one thing that takes most of it.
5. **Explain it before you change it:** "the list makes one query per row, 200 rows, 4 ms each". If the sum doesn't match the measurement, you haven't found it.
6. **Fix, in this order:** don't do the work, do it once, do it later, do several at a time, do it closer, and only then do it faster.
7. **Measure the same way again.** Keep the change only if the gain is larger than the spread and worth the added code.
8. **Hold on to it** with a budget or test in CI, if this path matters.

## Usual suspects

- **Server:** a query per row, a missing index, fetching everything to show ten, calls in sequence that could run together, no connection reuse.
- **Page:** huge images, code for other pages, fonts blocking text, layout moving as things load, a chain of requests. Targets at the 75th percentile of real visits: largest content within 2.5 s, response to input within 200 ms, layout shift below 0.1.
- **Memory:** a cache with no limit, listeners never removed, whole files read at once.
- **Bill:** idle machines, chatty logs, data crossing regions, retries.

## Before believing a benchmark

Did it do the work, or fail quickly? What was the limit: processor, disk, network, the test client itself? Was it warmed up? Are both sides doing the same job? Is it the average or the slow end? Would it hold with a hundred at once?

Caching can hide the cause and adds a new question: when is it wrong? Say who clears it.

## Report

Before and after with the spread, the cause in one sentence, the change, what it cost in complexity, how to repeat the measurement.

## Done when

The target is met under the conditions from step 2, or you can show what stands in the way.
