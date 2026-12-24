---
name: accessibility
description: Checks and fixes screens against WCAG 2.2 AA with keyboard, screen reader and contrast tests. Use for a11y, "can everyone use this?", colour contrast, focus, forms, dialogs, or before a public launch.
---

# Accessibility

Automated tools find a minority of the problems. The rest show up when you put the mouse away.

## Steps

1. **Run the tool the project has** (axe, Lighthouse, a lint plugin). Fix what it finds; that's the floor.
2. **Use only the keyboard.** Tab through the whole task. Can you reach everything, see where you are, open and close menus and dialogs, and never get trapped? Does the order make sense? When a dialog closes, does focus go back to what opened it?
3. **Read the accessibility tree.** Every control needs a role, a name and its state. "Button" with no name is a wall.
4. **Zoom to 200%, then to a 320 pixel wide view.** Nothing cut off, no scrolling in two directions.
5. **Check contrast:**

   ```sh
   node "${CLAUDE_SKILL_DIR}/scripts/contrast.mjs" "#6b7280" "#ffffff"
   ```

   Normal text needs 4.5:1. Large text (24px, or about 18.7px bold), icons and control borders need 3:1. For a failing pair it suggests the nearest colour that passes.
6. **Turn on reduced motion** and confirm that large movement stops.
7. **Listen to the main task** in a screen reader if one is available. If not, say it wasn't tested.

## Added in WCAG 2.2, often missed

- Focus isn't completely covered by sticky headers or banners (2.4.11).
- Anything done by dragging can also be done by clicking or tapping (2.5.7).
- Targets are at least 24 by 24 CSS pixels, or have enough space around them (2.5.8).
- Help is in the same place on each page (3.2.6).
- People aren't asked for the same information twice in one process (3.3.7).
- Signing in doesn't depend on memory or a puzzle: allow paste and password managers (3.3.8).

## Fixing

Start with the right HTML element; it brings the role, keyboard behaviour and focus with it. Add ARIA only when no element fits, because wrong ARIA is worse than none. Give each input a visible label. Announce errors and results in a live region, and link an error to its field. Don't use colour as the only signal. Give images useful text, and decorative ones an empty `alt`.

## Report

What blocks someone, who it blocks, the criterion, the fix. Keep "tested" apart from "not tested". Never say a product "is compliant" after a partial check.

## Done when

The main tasks can be finished by keyboard alone, every text pair passes, and the tool reports nothing new.
