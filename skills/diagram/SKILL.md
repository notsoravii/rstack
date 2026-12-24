---
name: diagram
description: Draws architecture, flow, sequence, state and data diagrams that make one point and match the code. Use for "draw this", "diagram", explaining a system visually, or adding a picture to docs or a pull request.
---

# Diagram

A diagram earns its place when it shows something a paragraph can't: a shape, an order, a loop. Decide what that is before you draw.

## Steps

1. **Write the caption first,** as a claim: "Every payment passes through the queue twice". The drawing exists to show that.
2. **Choose the kind by the question:**

   | Question | Kind |
   |---|---|
   | What talks to what? | Boxes and arrows |
   | In what order, between whom? | Sequence |
   | What can it be, and what moves it? | States |
   | How does the data relate? | Entities |
   | What happens if? | Flow |

3. **Read the code** for each box and arrow. Mark anything planned but not built.
4. **Keep it to about nine boxes.** If you need more, draw an overview and one close-up.
5. **Label the arrows** with what moves or happens. An arrow with no label only says "related".
6. **Look at the rendered picture.** Crossing lines, cut-off labels and wrong direction show up only there.

## Format

Default to Mermaid in Markdown: it lives beside the code, shows on GitHub and can be compared in reviews. Use SVG when layout matters or it's for an audience. Check that it's readable in light and dark, at the size it will be shown.

```mermaid
flowchart LR
  Browser -->|order| API
  API -->|save + event| DB[(Orders)]
  DB -->|event| Worker
  Worker -->|receipt| Email
```

## Conventions

Left to right or top to bottom, one direction. The same shape means the same kind of thing. Colour carries one meaning, repeated in words. The names are those in the code.

For state diagrams, look for states nobody can leave, events that arrive in the wrong state, and two states that are really one. Drawing often finds the bug.

## Done when

Someone who reads only the picture and caption gets the point, and every arrow can be traced to a line of code or is marked as planned.
