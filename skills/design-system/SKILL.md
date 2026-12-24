---
name: design-system
description: Creates or extracts a visual identity as colour, type, spacing and component rules, saved in DESIGN.md with tokens. Use for a new brand or look, "make a design system", inconsistent styling, or matching a reference site.
---

# Design system

A design system is a set of decisions made once. Its value is in saying no: these six colours, these five sizes, this one way to draw a card.

## Start from what's there

- **The product already has a look:** extract it. Count the colours, sizes, radii and shadows in use, keep the common ones, and map the near-misses to them. Changing the identity isn't part of tidying.
- **There's a reference:** measure it. Learn its proportions, density and contrast. Take those relationships, not its logo, artwork, wording or exact palette.
- **Nothing yet:** find something particular to the subject. What are its tools, materials, places, printed forms? A boatyard and a tax office shouldn't share a palette.

## Decide, in this order

1. **One sentence of character** that rules things out: "a workshop manual, not a magazine".
2. **Type.** One family or two with a clear contrast between them. Check the licence, the languages needed and that numbers line up. Set a scale of five or six sizes.
3. **Colour.** Background, surface, text, quiet text, border, one main action, and the states: success, warning, danger. Name them by job and not by hue. Test every text pair with the contrast script in the `accessibility` skill.
4. **Space.** One step (4 or 8 pixels) and its multiples. More space between groups than inside them.
5. **Shape and depth.** One radius approach and one way of showing elevation.
6. **Dark theme,** if wanted, designed and not inverted.

Show two directions that truly differ, on a real screen of this product with real content. Swatches alone can't be judged.

## Save it

`DESIGN.md`: the character sentence, each decision with its reason, when to use each token, and three things this product doesn't do. Put the values in the project's own token format (CSS variables, theme file) so there's one source. Then use them on one real screen to prove they work.

## Done when

Two people building different screens from `DESIGN.md` would produce screens that belong together, and every text pair passes contrast.
