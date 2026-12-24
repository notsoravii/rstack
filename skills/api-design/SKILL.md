---
name: api-design
description: Designs or changes HTTP, RPC, GraphQL or library APIs that others depend on. Use for new endpoints, request and response shapes, pagination, error formats, versioning, webhooks, or "is this a breaking change?".
---

# API design

Once someone depends on it, a mistake in an API is permanent. Spend the care before the first caller arrives.

## Steps

1. **List the callers and their jobs.** Write the three calls they'll make most, as real requests.
2. **Copy the house rules.** Read existing endpoints for naming, casing, ids, dates, errors and auth. Being consistent with a so-so convention beats adding a better second one.
3. **Shape the resource around the caller's words,** not your tables.
4. **Settle the questions everybody asks later:**
   - **Lists:** page from the start, with a cursor if rows are added while people read. Give a maximum size.
   - **Retries:** a call that creates or charges takes an idempotency key, and says what a repeat returns.
   - **Errors:** a stable code for machines, a sentence for people, the field at fault, and a request id. Use the right status.
   - **Time and money:** ISO 8601 with offset; smallest currency unit as an integer, plus the currency.
   - **Partial updates:** say what missing means and what null means.
   - **Long work:** return at once with something to poll or a webhook.
5. **Check access on the server for every call and every object,** including ids nested in the body. Return only fields the caller may see.
6. **Set limits:** body size, page size, rate. Say what happens at the limit.
7. **Write the reference entry and one working example** before the implementation.

## Is it breaking?

Breaking: removing or renaming, a new required input, a narrower accepted value, a changed type, default, order, status or error code, and a new value in a list that callers match on.
Usually safe: a new optional input, a new output field, a new endpoint.

For a breaking change: add the new form beside the old one, tell callers, measure who still uses the old one, then remove it on a date you announced.

## Webhooks

Sign them, include an id and a time, expect to send twice, retry with growing gaps, and let the receiver fetch the current state instead of trusting the order.

## Done when

A stranger could call it correctly from the example alone, and the error for each likely mistake tells them how to fix it.
