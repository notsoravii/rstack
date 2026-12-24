---
name: lock-lesson
description: Turns a repeated mistake or hard-won discovery into something that prevents it next time. Use for "we keep doing this", "remember this", corrections made twice, or after a painful bug or review.
---

# Lock the lesson

Being told once is a correction. Being told twice means the first time was stored in the wrong place. Put the lesson where it can't be missed.

## Steps

1. **State the lesson** as a rule with its reason: "Money is stored in cents, because adding decimals lost a cent on invoices".
2. **Check that it's true and general.** One odd case isn't a rule. Look for places that already break it, and for older rules that say the opposite.
3. **Use the strongest place that fits,** starting at the top:

   | | Place | Works because |
   |---|---|---|
   | 1 | Remove the possibility: type, constraint, API without the bad option | The mistake can't be written |
   | 2 | Automatic check: test, lint rule, CI step, hook | It fails at once, with a message |
   | 3 | A better tool: script, template, default | The right way is the easy way |
   | 4 | A message at the moment it matters: error text, comment on the line | It's seen when needed |
   | 5 | A line in the project's agent or contributor notes | It depends on being read |

4. **Build it.** For 1 to 3, show that it catches the original mistake.
5. **Make the message teach:** what's wrong, why, what to do instead.
6. **Fix the existing cases,** or list them.

## Notes files

When only a note will do: one line, in the section where someone would look, replacing any older line on the subject. Every line there is read in every session, so a stale one costs more than a missing one. Delete a line when a check has taken its place.

Don't record secrets, personal details, things the code already says, or something that's only true this week.

## Looking back over a session

Asked to learn from a whole session, collect the corrections, the repeated steps and the wrong turns. Keep at most three that will come up again.

## Done when

Making the old mistake again gives a clear failure, or you've said why only a note was possible.
