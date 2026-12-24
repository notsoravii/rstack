---
name: design-build
description: Builds production screens and components from a brief, mockup or idea, with every state and screen size. Use for "build this page", landing pages, dashboards, forms, turning a screenshot into code, or trying variants.
---

# Build a design

Generated interfaces look alike because nobody chose anything. Choose on purpose, then build all of it, including the parts a demo never shows.

## Steps

1. **Read `DESIGN.md`, the theme and two existing screens.** Use the components that exist. With no system in place, make the few decisions this screen needs and write them down.
2. **Know the one job.** What should the person do or understand here? That gets the strongest position. Everything else is quieter.
3. **Write the real words first.** Layout follows content. Placeholder text hides the long name that will break it.
4. **Choose one memorable thing** that belongs to the subject. Keep the rest calm.
5. **Build from the smallest screen up.** Real HTML elements, the project's tokens, no fixed heights around text.
6. **Build every state:** empty, loading, error, long content, one item, many, no permission, disabled, focused.
7. **Look at it.** Take screenshots at about 360, 768 and 1440 pixels, in each theme. Compare with the brief and fix what you see. Reading the code isn't looking.
8. **Use it with only the keyboard,** then with larger text.

## Signs that nobody chose

A gradient headline, three equal cards with an icon each, a tiny label above every heading, everything centred, the same radius and shadow on everything, invented numbers and quotes, buttons that say "Get started" on every page. Each can be right. Together they mean defaults.

## From a mockup

Match spacing and proportion before colour. Lay your screenshot over the original to compare. List what the mockup doesn't show (hover, error, small screens), decide those, and say what you decided.

## If variants were asked for

Change the idea, not the paint: a different thing first, a different layout, a different amount per screen. Put them side by side with one line each on what it's best at.

## Done when

You've seen every state at three widths, nothing overlaps or scrolls sideways, it works by keyboard, and no invented facts are left on the page.
