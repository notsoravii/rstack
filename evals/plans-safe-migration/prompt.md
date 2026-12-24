---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

orders table has like 80 million rows on postgres 15 and gets written to all day. i need to add a required column "region" and an index on it. give me the migration, dont run anything
