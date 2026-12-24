---
name: architect
description: Designs types, interfaces and module boundaries before the logic is written. Use for "architect this", "how should I structure this", new modules or services, or any change where a wrong shape is costly to undo.
---

# Architect

Write the skeleton first: data types, function signatures and which module owns what. A skeleton can be read in five minutes and thrown away without regret.

## Steps

1. **Learn the house style.** Find two similar features in the repo and note how they split files, name things, handle errors and get tested. Match it unless it's the thing being fixed.
2. **Write the data down.** The records, their states and what moves them between states. For each field: who sets it, can it be missing, can it change.
3. **Write the callers first.** Draft the code that will *use* the new module. It shows what the interface should be better than the inside does.
4. **Write signatures.** Inputs, outputs and the failures a caller must handle. Use types that make a wrong call fail to compile where the language allows it.
5. **Place the boundaries.** Keep decisions (pure code, easy to test) apart from effects (network, disk, clock). Outside data is checked and converted at the edge.
6. **Try to break it on paper.** Walk through the main path, one failure, and the most likely next request. If the next request means rewriting it, adjust.
7. **Compare one real alternative.** A different split, not a variation. Two lines on why it lost.

## Output

The skeleton as real code that compiles, with bodies left unimplemented, plus a short note: the shape in a sentence, who owns which state, the alternative and why not, and what you're least sure of. For anything hard to undo, show it to the person before filling it in.

## While filling it in

If the code starts to fight the skeleton (a parameter passed through three layers, a type with ever more optional fields), stop and change the skeleton. That friction is information.

## Done when

Someone who knows the repo could write each body without asking where things go.
