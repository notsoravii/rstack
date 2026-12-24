# Engineering lens

**Fit**
- Does the repo already do part of this? Search for it before accepting new code.
- Is anything here solved by the platform, framework or a dependency already installed?
- Does the plan add a service, queue, cache or library? Each needs a reason that today's load supports.

**Shape**
- Draw how data moves through the change. For each arrow, ask what happens when it's empty, wrong, late or repeated.
- Which component owns each piece of state? Two owners is a finding.
- What do two users, two tabs or two workers do to it at once?

**Failure**
- For each outside call: time limit, retry rule, and what the user sees when it stays down.
- If it stops halfway, what is left behind and who cleans it up?
- How would you find out it's broken in production, before a customer tells you?

**Security**
- Who may do this, and where is that checked on the server?
- What new input arrives, and what does it reach: SQL, a shell, HTML, a file path, a model prompt?

**Tests**
- List the behaviours, then the cheapest level that would really catch each one breaking.
- Any bug being fixed needs a test that fails today.

**Release**
- Can old and new versions run together during the rollout? If the schema changes, they'll have to.
- What's the way back, and how long does it take?
