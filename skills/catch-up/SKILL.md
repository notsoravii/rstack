---
name: catch-up
description: Brings someone up to date in plain words, with what needs their decision first. Use for "what did I miss", "where are we", "summarise this thread", "say that simply", or returning to work after a break.
---

# Catch up

The person was away, or got lost in detail. They need where things stand and what's waiting on them, without reading back.

## Steps

1. **Find the starting point.** Their last message, their last commit, or the time they name.
2. **Collect from real state,** not memory: `git log` and `git status`, open pull requests and checks, issues, running jobs, notes files, this conversation. Agents and people both report things as done that aren't, so check the important ones.
3. **Sort into three:** needs you, changed, still running.
4. **Write it for someone who has forgotten the names.** Replace labels invented along the way with what they mean.

## Format

```markdown
**Where it stands:** one or two sentences.

**Needs you**
1. The decision, what you recommend, what happens if they do nothing.

**Changed since you left**
- What is different for them, not which files moved.

**Still going**
- What, and what will show it's finished.
```

Leave out empty sections. If nothing needs them, say that first; it's the best news.

## "Say that again simply"

Restate the last message in everyday words, shorter than before. Keep every number and every warning. Leave out how you got there.

## Done when

They can answer each waiting question from your message alone, without scrolling up or opening a file.
