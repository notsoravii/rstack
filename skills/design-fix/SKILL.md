---
name: design-fix
description: Finds and repairs what looks wrong on a live screen, with before and after screenshots. Use for "this looks off", "fix the UI", misalignment, spacing, crowding, broken layouts on phones, or polish before release.
---

# Fix a design

People can tell that a screen is wrong long before they can say why. Your job is to name the cause, fix it in the right place, and show the difference.

This changes how things look. If the steps themselves confuse people, use the `ux-review` skill.

## Steps

1. **Look before reading code.** Open the real screen at about 360, 768 and 1440 pixels and in each theme. Save the screenshots as "before". Write down your first reaction, because you only get one.
2. **Inspect in this order.** Earlier items cause later ones:
   1. **Broken:** overlap, cut-off text, sideways scrolling, missing images, unreadable contrast.
   2. **Order:** does the eye go to the right thing first? Squint, and see what's left.
   3. **Alignment:** how many different left edges are there? Each needs a reason.
   4. **Spacing:** are related things closer together than unrelated ones?
   5. **Type:** number of sizes and weights, lines longer than about 75 characters, tight line height.
   6. **Colour:** near-duplicates, too many accents, meaning carried by colour alone.
   7. **States:** hover, focus, disabled, empty, loading, error.
   8. **Detail:** icon sizes, optical centring, numbers that don't line up.
3. **Measure instead of guessing.** Read computed styles. "The gaps are 14, 16 and 19 pixels" leads to a fix; "spacing feels uneven" doesn't.
4. **Fix the cause.** If a token or shared component is wrong, change it there and check the other places that use it. If only this screen is wrong, change only this screen. Don't add a new value when an existing token is close.
5. **One fix, one look.** Take a new screenshot at the same size after each change. Undo anything that didn't clearly help.
6. **Check the neighbours:** two other screens that use what you touched.

## Restraint

Keep the product's identity. Don't restyle what wasn't mentioned, swap fonts or add decoration. When the honest finding is that the design direction itself is the problem, say so and suggest the `design-system` skill.

## Report

Before and after for each fix, one sentence on the cause, the file changed, and what you noticed but left alone. Put what the person asked about first.

## Done when

The original complaint is gone at every size and theme you checked, nothing else moved by accident, and the pictures prove both.
