---
name: resilience
description: Makes code survive slow networks, crashes, retries, duplicates and races. Use for outside API calls, queues, background jobs, webhooks, payments, scheduled tasks, concurrency bugs, or "what if this fails halfway?".
---

# Resilience

Every call to something you don't control ends in one of four ways: yes, no, late, or silence. Most code handles the first two.

## Steps

1. **List the calls** that leave the process, and the places two things can happen at once.
2. **For each call, fill in a row:**

   | Call | Time limit | Retry? | If it stays down | If it happened but the reply was lost |
   |---|---|---|---|---|

3. **Fix the empty cells,** worst consequence first: money, lost data, wrong data, then inconvenience.
4. **Break it on purpose.** Make the dependency slow, make it refuse, kill the process halfway, deliver the message twice, run two at once.

## Building blocks

- **Time limits everywhere.** A call without one can hold a thread for ever. The caller's limit must be longer than the callee's, or the work goes on with nobody listening.
- **Retry only what's worth retrying:** timeouts, connection failures, 429 and 5xx. Wait longer each time, add randomness, cap the number. Retry at one layer, because three layers of three make twenty-seven calls.
- **Make repeats harmless.** Give each intention an id, store it with the result in the same transaction, and return the stored result on a repeat.
- **Save, then tell.** When a change must also send a message, write the message in the same transaction and send it from there. Otherwise a crash between the two loses one.
- **Let the database decide races.** A unique constraint or a conditional update (`WHERE version = 7`) can't be beaten by timing. Read, check, then write can.
- **Bound everything:** queues, pools, body sizes, loops. Refuse early instead of falling over late.
- **Fail in the safe direction.** An access check that can't get an answer says no. A recommendation box that can't get one shows nothing.

## Jobs

They can start twice, stop anywhere and run late. Keep progress outside memory, work in pieces, and put a message that keeps failing where a person will see it.

## Testing without the live service

Write a small stand-in that keeps state and behaves like the real one: same routes, ids, signatures, delays and errors, with a switch to make it slow, refuse or repeat a message. Base it on recorded real replies, and compare it with the service's test environment now and then, because a stand-in that has drifted passes broken code.

## Done when

Every row is filled, you've watched at least the worst failure happen, and what the user sees during it is a sentence someone wrote on purpose.
