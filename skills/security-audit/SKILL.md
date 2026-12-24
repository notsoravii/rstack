---
name: security-audit
description: Audits a codebase or app you own for exploitable weaknesses and proves each one safely. Use for "security audit", "is this secure?", "check for vulnerabilities", leaked keys, auth and permission checks, or before a launch.
---

# Security audit

A useful audit is short: weaknesses that someone could really use, each with proof and a fix. A scanner's 400 lines are where the work starts.

Work only on systems the person owns or is authorised to test. Prove problems with harmless input, on a local or test copy.

## Steps

1. **Map the doors.** List every place outside input arrives: routes, forms, uploads, webhooks, queues, command arguments, files, model prompts. Note who can reach each: anyone, signed-in people, admins, other services.
2. **Name what's worth stealing or breaking:** accounts, personal data, money, keys, the ability to run code.
3. **Run what's installed** (dependency audit, static analysis, secret scan). For secrets, use the bundled scanner, which hides the values it finds:

   ```sh
   node "${CLAUDE_SKILL_DIR}/scripts/find-secrets.mjs" .
   ```

   Add `--history` to search old commits too.
4. **Check permissions by hand; it finds the most.** For each action that reads or changes something: is there a check on the server, and does it check *this object* for *this person*? Try another user's id. Try it signed out. Try fields the form doesn't show, such as `role` or `price`.
5. **Follow input to where it does harm.** Start at the dangerous call (query, shell, HTML, file path, server-side fetch, deserialiser) and trace back. If a person's input gets there unchanged, that's a finding.
6. **Go through `references/checklist.md`,** which follows the OWASP Top 10:2025. If the product calls a language model or runs agents, read `references/ai-apps.md` as well.
7. **Prove or drop each one.** Show the request and the response, or the exact path through the code. Mark anything you couldn't prove as "likely" and say what's missing.

## Where AI-written code goes wrong

Look here first in generated code: a page that's hidden but whose API is open, prices and roles trusted from the browser, database rules left permissive, secrets in client code, package names that don't exist (use the `dependencies` skill), and errors that send internals to the user.

## Severity

Judge by who can do it and what they get. *Critical:* anyone can take data, accounts or run code. *High:* any ordinary user can reach another's data. *Medium:* needs unusual conditions. *Low:* makes another attack easier. A missing header with no attack behind it is a note.

## If you find a live secret

Never print or copy it. Give the file, line and kind. It has to be replaced at the provider, because deleting it from the code leaves it in history. Then check the logs for use.

## Report

One paragraph on the real state of things. Then per finding: what an attacker does, what they get, proof, `path:line`, the fix, and a test that keeps it fixed. End with what you didn't cover. Never write "secure"; write what you checked. Keep the report out of public issues and repos until the fixes are live.

## Done when

Every door on the map has been checked for permission and input, and each finding would convince a doubtful engineer.
