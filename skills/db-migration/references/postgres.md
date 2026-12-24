# Postgres: safe ways to do common changes

Always begin a schema change with a short wait, so a blocked change gives up instead of blocking everyone behind it:

```sql
SET lock_timeout = '3s';
```

If it gives up, try again later. Find what blocked it with `pg_blocking_pids(pid)`.

| Change | Risk | Safer way |
|---|---|---|
| Add an index | Blocks writes while it builds | `CREATE INDEX CONCURRENTLY`, outside a transaction |
| Add a column with a constant default | Fast since version 11 | Fine as one step |
| Add a column with a changing default (`gen_random_uuid()`) | Rewrites the table | Add it empty, set the default, backfill in batches |
| Require a value | Scans the table under a strong lock | Add `CHECK (col IS NOT NULL) NOT VALID`, `VALIDATE CONSTRAINT`, then `SET NOT NULL` (version 12 and later use the check and skip the scan), then drop the check |
| Add a foreign key | Checks every row while holding locks on both tables | Add it `NOT VALID`, then `VALIDATE CONSTRAINT` separately |
| Add a unique constraint | Builds an index under a strong lock | Build a unique index concurrently, then `ADD CONSTRAINT ... USING INDEX` |
| Change a type | Often rewrites the table | New column, write both, copy, switch |
| Rename a column or table | Breaks running code at once | New column, or a view with the old name |
| Drop a column | Quick, but breaks code that still selects it | Stop using it, deploy, then drop |

**Check afterwards**

- A concurrent index build that fails leaves an invalid index. Find it with `SELECT indexrelid::regclass FROM pg_index WHERE NOT indisvalid;`, drop it concurrently and build again.
- `NOT VALID` skips the scan, but adding the constraint still takes a brief strong lock. Keep the `lock_timeout`.
- Many migration tools wrap each file in a transaction. Turn that off for concurrent statements.
- One strong lock per transaction. Several together are held until the last one ends.

Behaviour changes between versions, so confirm it in the documentation for the version you run.
