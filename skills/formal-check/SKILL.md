---
name: formal-check
description: Proves a rule about states, timing or concurrency by checking every possible order of events in a small model.
argument-hint: "[the rule or the part of the system]"
disable-model-invocation: true
---

# Formal check

Subject: `$ARGUMENTS`

Tests try some orders of events. A model checker tries them all, for a small version of the system. It's worth hours for locks, queues, retries, payments, sync and permission rules, and rarely for anything else.

## Steps

1. **Write the rules in plain sentences.** "A seat is never sold twice." "Every accepted order is shipped or refunded in the end." The first kind says something bad never happens, the second that something good finally does.
2. **Make the model small.** The states, the events that change them, and everything the outside may do: lose a message, deliver it twice, reorder it, crash between any two steps. Leave out what the rule doesn't depend on.
3. **Choose the tool:**
   - What the project already uses.
   - For a modest number of states, a short breadth-first search in the project's language. It needs no new tool and can use the real transition function.
   - TLA+ or Alloy for larger designs; Dafny, Lean or Kani to prove the code itself.
4. **Start tiny:** two users, one item, one crash. Most design faults show at that size.
5. **Check the checker.** Break the design on purpose, for example by removing the lock. It must find the fault. If it doesn't, the model is wrong.
6. **Run it.** For a failure, turn the shortest path into a story anyone can follow, and then into a test of the real code.
7. **Tie it to the code.** Name the function for each step. A proof about a design nobody built proves nothing. Property-based tests on the real code cover part of the gap.

## Report

The rules, the size checked (users, items, steps, states visited), the result, the assumptions, and what the model leaves out. Say "no violation up to this size", not "proved correct", unless it's a real proof.

If it should stay true, add the check to CI with a time limit, and a note beside the code on when to update the model.

## Done when

The rules hold for every order at the stated size, the broken version is caught, and each model step points to code.
