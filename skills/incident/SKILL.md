---
name: incident
description: Guides response when production is broken, then writes the review afterwards. Use for outages, "the site is down", error spikes, data loss, leaked keys or a suspected breach, and for postmortems.
---

# Incident

First stop the harm. Then understand. Most outages get longer because people do those in the other order.

## While it's broken

1. **Say what's happening in one line:** who is affected, what they can't do, since when. Note the time of everything from now on.
2. **Ask what changed.** Deploys, config, flags, data, traffic, certificates, suppliers' status pages. Usually it's the last change.
3. **Choose the quickest safe relief:** roll back, turn a flag off, add capacity, block the bad input, serve something simpler. It doesn't have to be the real fix.
4. **Save evidence first if it takes seconds:** logs, a dump, a screenshot. A restart destroys it.
5. **Change one thing at a time,** and write down what and when.
6. **Update people** on a fixed rhythm, even with "no news, next update at 14:30". Say what users can do meanwhile.
7. **Check recovery as a user,** then watch the numbers for as long as the problem took to appear.

You propose, the person decides: anything that changes production needs their yes. Give the exact command, what it does and how to undo it. Reading logs and graphs needs no permission.

## Special cases

- **Data being damaged:** stop the writer first. Copy the present state before you repair anything. Work out the affected rows with read-only queries.
- **A leaked key:** make a new one, switch over, turn the old one off, then look for use of it. Removing it from the code isn't enough.
- **A suspected break-in:** keep the evidence, cut the access, bring in whoever is responsible for security and legal duties. Reporting deadlines can be short, so raise that in the first hour.

## Afterwards

Within a few days, while memory is fresh:

```markdown
**Summary:** what users saw, how many, how long.
**Timeline:** started, noticed, eased, solved.
**Why it happened:** the chain, down to something we can change.
**Why it wasn't caught:** in review, in tests, in monitoring.
**What helped, and where we were lucky.**
**Actions:** few, each with an owner and a date. At least one makes this kind of failure impossible or obvious.
```

Write about the system and not about who did it. "Be more careful" isn't an action.

## Done when

Users are back to normal and that has held; the review exists; each action is where the team tracks its work.
