---
name: db-migration
description: Plans and reviews schema and data changes that must not lock tables, lose data or break the running version. Use for migrations, new columns, indexes, constraints, backfills, renames, or "is this migration safe?".
---

# Database migration

Two things cause most migration outages: a lock that queues every other query behind it, and a schema that the still-running old code can't use. Plan for both.

## Steps

1. **Get the facts.** Engine and version, table size, writes per second, how migrations run here, and whether old and new code overlap during a deploy. They nearly always do.
2. **Split it into safe stages:**
   1. **Add** the new column, table or index. Nothing uses it yet.
   2. **Write both** old and new.
   3. **Copy** old rows in small batches.
   4. **Compare** the two, then **read** the new one.
   5. **Stop** writing the old one.
   6. **Remove** it, in a later release.

   Each stage is its own deploy, and each can be reversed until the last. A small table on a quiet app may not need all six. Say so when you skip.
3. **Look up the lock** each statement takes on this version. Read `references/postgres.md` for Postgres. For others, check the vendor's page on online schema changes.
4. **Write the way back** for each stage. Where there isn't one (dropped data), say so clearly, and confirm that a backup exists and has been restored at least once.
5. **Rehearse** on a copy with realistic size. Record the time and the locks.
6. **Watch it** while it runs: blocked queries, replication delay, error rate. Decide beforehand what makes you stop.

## Backfills

Small batches by primary key, a short pause between them, and progress saved so that it can restart. Safe to run twice. Never one `UPDATE` over a large table: it holds locks and bloats storage.

## Stop and ask

Ask the person before running anything against production, and before any step that deletes or overwrites data. Give the exact statement and what it affects. Approval for staging doesn't cover production.

## Done when

Old code works against the new schema, new code works against the old one for as long as they overlap, and the rehearsal's timing is written in the plan.
