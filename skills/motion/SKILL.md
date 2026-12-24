---
name: motion
description: Designs and builds interface animation that explains what changed, and stays smooth. Use for transitions, micro-interactions, loading and gesture feedback, "make it feel alive", or animation that stutters or annoys.
---

# Motion

Movement should answer a question: where did that come from, did it work, what's connected to what? Movement that answers nothing is delay.

## Steps

1. **Name the question** each animation answers. If there isn't one, leave it out.
2. **Pick one moment** worth care, and make the rest quick and plain.
3. **Choose timing by distance and importance.** Around 100 to 150 ms for a press or hover, 200 to 300 ms for things that open or move, rarely above 500 ms. Leaving is faster than arriving.
4. **Choose easing by cause.** Things that enter slow down into place. Things that leave speed up. Things that follow a finger have no easing at all, then settle when released.
5. **Move only `transform` and `opacity`** where you can. Animating size or position makes the browser redo layout on each frame.
6. **Let people interrupt.** A second click halfway should turn round from where it is, not wait or jump.
7. **Respect reduced motion.** Replace travel with a short fade, or nothing. Keep the information.
8. **Watch it** at full speed, then at a tenth, then on a slow device with the performance panel open. Look for jumps in the first and last frame.

## Tools

Use CSS transitions for two states, CSS keyframes for simple loops, and the browser's view transitions for moving between screens where support is enough. Bring in a library only for gestures, springs or long sequences, and prefer the one already installed.

## Usually wrong

Everything fading up on scroll. Motion that repeats beside text someone is reading. Waiting for an animation before the button works. Bounces in serious moments such as payment or errors. More than three flashes a second, which can cause seizures.

## Making a clip

If a recording of an animation is wanted, render it from the code at a fixed frame rate, so that each frame is exact. For a loop, check that the first and last frames match.

## Done when

You can say what each animation tells people, it runs without dropped frames on a modest device, and reduced motion has been tried.
