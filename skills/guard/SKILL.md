---
name: guard
description: Turns on safety checks for this session, so risky commands need your approval and edits can be kept inside one folder.
argument-hint: "[folder to stay inside | off]"
disable-model-invocation: true
hooks:
  PreToolUse:
    - matcher: "Bash|PowerShell|Edit|Write|NotebookEdit"
      hooks:
        - type: command
          command: node
          args: ["${CLAUDE_PLUGIN_ROOT}/skills/guard/scripts/guard.mjs", "hook"]
          timeout: 10
---

# Guard

Request: `$ARGUMENTS`

Two protections, for work near production, shared machines or code you don't want touched:

1. **Risky commands ask first:** deleting folders, throwing away git work, force-pushing, dropping or emptying tables, destroying cloud resources, publishing.
2. **Edits stay in one folder,** if one was named. Edits outside it are refused.

## Turn it on

1. If a folder was named, set it. With no folder, clear an older one:

   ```sh
   node "${CLAUDE_SKILL_DIR}/scripts/guard.mjs" limit "${CLAUDE_PROJECT_DIR}" "<folder>"
   node "${CLAUDE_SKILL_DIR}/scripts/guard.mjs" limit "${CLAUDE_PROJECT_DIR}"
   ```

2. **Check that it's really working.** Run this harmless command on its own:

   ```sh
   echo rstack-guard-check
   ```

   It must be refused with "rstack guard is on". If it prints the text instead, the checks are *not* active. Say so plainly, and don't let the person believe they're protected. The usual reason is that rstack was copied as plain skills; the checks need it installed as a plugin.
3. Tell the person in one or two lines what's on.

## While it's on

When a command is stopped, explain what it would do and wait for their answer. Don't reach the same result another way: that includes writing files through the shell outside the chosen folder, which the edit check can't see.

## Turn it off

For `off`, clear the folder as above. The command check ends when the session does.

## What it isn't

It recognises common dangerous commands by their text. An unusual spelling or a script that deletes things gets past it. Backups and limited permissions are the real protection.
