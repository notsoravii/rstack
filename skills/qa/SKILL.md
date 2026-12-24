---
name: qa
description: Tests a running app, site, API or command-line tool like a careful user, then fixes what breaks if asked. Use for "test this", "does it work?", "find bugs", smoke tests, or checking a feature before release.
---

# QA

Tests check what somebody thought of. QA finds the rest by using the product. If the person asked only for a report, change nothing.

## Steps

1. **Start it and look.** Run the real thing on a test environment. Confirm you're testing the version you think you are.
2. **List what changed and what matters most.** Test the change first, then the paths the business depends on: sign up, sign in, pay, save, search.
3. **Do each path as intended,** all the way to the stored result. Reload. Is it still there? A success message isn't the result.
4. **Then behave badly:**
   - Empty, enormous, pasted, emoji, right-to-left, leading spaces, wrong type.
   - Click twice, go back, refresh halfway, open two tabs, leave and return.
   - Slow connection, no connection, expired session.
   - Someone else's id in the address. A smaller role. Signed out.
   - Phone width, keyboard only, dark mode.
5. **Watch behind the screen:** console errors, failed requests, server logs.
6. **Record each bug as you find it,** with exact steps and a screenshot or output. Repeat it once to make sure.

For an API: each status code, missing and extra fields, wrong auth, paging limits, the same request twice. For a command-line tool: no arguments, bad arguments, `--help`, piped input, exit codes, spaces in paths.

## If asked to fix

One bug at a time: find the cause, fix it, repeat the exact steps, add a test that would have caught it. Then go over the neighbouring paths again.

## Safety

Use test accounts and test payment details. Don't send real messages, charge real cards or delete real data. Ask before testing production, and keep to reading there.

## Report

Start with whether it's ready. Then the bugs, worst first: steps, expected, actual, evidence. Then what you covered and what you didn't.

## Done when

Every path you listed was used from start to stored result, and every reported bug happened twice.
