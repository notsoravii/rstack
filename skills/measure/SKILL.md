---
name: measure
description: Compares prompts, skills, models or agent setups with a fair test, so you know which is better and by how much.
argument-hint: "[what to compare]"
disable-model-invocation: true
---

# Measure

Comparison: `$ARGUMENTS`

One good answer proves little, because the same prompt gives a different one tomorrow. Decide what "better" means, collect enough runs, and accept the result.

## Plan it before running anything

Write this down, and don't change it after you've seen results:

- **Decision:** what you'll do if A wins, if B wins, and if it's a draw.
- **Cases:** 20 or more real requests, including hard ones and ones where the right answer is to do nothing. Keep some aside that nobody tunes on.
- **Score:** what counts as success for each case.
- **Change:** one thing only. Same model, settings, tools and starting files for both.
- **Repeats:** at least three per case.
- **Cost:** estimated from one trial run. These runs cost real money, so get a yes first.

## Scoring

Best first: a program that checks the result, then a comparison with a known answer, then a model as judge. If you use a judge, give it one yes-or-no question at a time, hide which is which, swap the order, and compare it with 20 of your own judgments before you trust it.

## Running

Fresh start each time, and nothing carried over. Save the full output. Count crashes and timeouts as results; leaving them out flatters the worse one. Read ten transcripts yourself, since a score can be right for the wrong reason.

## Reading the result

- Compare case by case: how many got better, worse, or stayed the same.
- Give the range as well as the average. If the ranges overlap a lot, the answer is "no difference found".
- Look at where the loser won.
- Include cost and time. A small gain at three times the price may be a loss.

## Report

The decision first. Then the table, the number of cases and repeats, three telling examples, what could have biased it, and how to run it again.

## Done when

The planned runs are complete, someone else could repeat them, and the person can decide.
