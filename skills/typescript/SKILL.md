---
name: typescript
description: TypeScript habits that catch bugs at compile time. Use when writing, reviewing or fixing .ts or .tsx files, type errors, `any`, unsafe casts or loose compiler settings.
---

# TypeScript

The compiler only checks what you tell it. Tell it the truth, and as much of it as is useful.

## Model

- **Use a union for states,** not a bag of optional fields:

  ```ts
  type Load<T> =
    | { status: "loading" }
    | { status: "failed"; error: Error }
    | { status: "ready"; data: T };
  ```

- **Handle every case.** End a `switch` with `const unreachable: never = value`, so that adding a state breaks the build where it matters.
- **Separate look-alike values.** A user id and an order id are both strings. Brand them when mixing them up would be costly.
- **Derive types from one source:** `typeof`, `keyof`, `as const`, or a schema. Two handwritten copies drift.

## At the edges

- Data from the network, disk, environment, `JSON.parse` or a form is `unknown` until something checks it. Parse it once with the project's schema library, and pass typed values inward.
- `catch (e)` gives you `unknown` as well. Check before reading `.message`.

## Avoid

| Instead of | Prefer |
|---|---|
| `any` | `unknown`, then narrow |
| `value as Type` | a check, a type guard, or `satisfies` |
| `value!` | handle the missing case, or make it impossible earlier |
| `enum` | a union of string literals, unless the repo uses enums |
| `Function`, `object`, `{}` | the real signature or shape |
| three generics on one function | overloads, or two functions |

A cast is sometimes right, at a boundary the compiler can't see across. Give it one line saying why.

## Async

Every promise is awaited, returned or deliberately left with a `.catch`. Use `Promise.all` for independent work, and `Promise.allSettled` when one failure shouldn't lose the rest. Pass an `AbortSignal` to work that a user can leave.

## Settings

Suggest `strict` and `noUncheckedIndexedAccess` when they're off, with a count of the errors that would appear. Don't switch them on inside an unrelated change.

## Done when

The project's own type check passes without new `any`, casts or suppressions, or each new one has its reason beside it.
