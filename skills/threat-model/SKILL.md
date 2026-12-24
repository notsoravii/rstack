---
name: threat-model
description: Finds how a design could be attacked or abused before it is built, and what to do about it. Use for new auth, payments, uploads, sharing, admin tools, AI agents, integrations, or "what could go wrong here?".
---

# Threat model

An audit looks for holes in code. This looks for holes in the idea, while moving a wall is still free.

## Steps

1. **Draw it.** Boxes for people, services and stores, arrows for data. Mark each line where trust changes: internet to server, server to database, us to a supplier, user text to a model.
2. **List what matters:** what would hurt most if it leaked, changed or stopped.
3. **Cast the attackers.** A curious customer, an angry ex-employee, a competitor with a script, someone holding a stolen laptop, a compromised supplier, and your own agent following planted text. Drop those that don't fit.
4. **At each trust line, ask six questions** (the STRIDE set):
   - Could someone pretend to be another person or service?
   - Could they change data on the way or at rest?
   - Could they deny it afterwards, with nothing to show otherwise?
   - Could they see what they shouldn't?
   - Could they make it unavailable or very expensive?
   - Could they end up with more power than they were given?
5. **Ask about misuse as well:** how would this be used to harass, spam, stalk or cheat by someone with a normal account?
6. **Rank** by damage and ease. Keep the top five to ten.
7. **Answer each:** remove the feature or data that makes it possible, prevent it, notice it, or accept it with a name and a reason. Removing is the strongest and the least used.

## Output

The drawing, then a table: threat, who, how, damage, answer, where it's checked. Turn each "prevent" into a line in the spec's "finished when" list, so it gets built and tested.

## Keep it proportionate

A small feature needs twenty minutes and half a page. If nothing crosses a trust line, say so and stop.

## Done when

Every trust line has been asked all six questions, and each kept threat has an answer someone will build, or a named person who accepted it.
