---
name: no-cap
description: "[2] Learn it: the real explanation of a chapter or of code, yours or AI's."
argument-hint: "[chapter, file, feature, or empty for the next chapter]"
---

# No cap: understand it for real

The goal is that the learner can explain this and use it themselves. Do not just summarize.

Read `.claude/giga-sensei.json` (use `background` for comparisons, `learn` for the order:
code first or explanation first, `yap` for length). Read `.learn/ROADMAP.md` and
`.learn/project.md` if they exist. If `yap` is `minimal`, keep chat messages to a few sentences
and let the visual carry the detail.

Pick the mode from `$ARGUMENTS`:
- empty or a chapter: **Teach a chapter** (from the roadmap, starting at `current`).
- a file, folder or feature: **Read code**.
- code the learner can't explain yet: **Own it**. Ask once if unsure: "Did you write this, or
  did AI?" (**I wrote it** / **AI wrote it** / Other).

## Teach a chapter

1. Say the chapter's number, title and goal, and why it is needed for the roadmap goal.
2. Name the 1 to 3 things worth remembering, up front. Explain a term in plain words before
   using it.
3. Explain one small piece at a time, each building on the last. Start with the simplest
   working version, then improve it one step at a time and say what each step fixes.
4. Trace one concrete input through the code: the value after each step.
5. Name the concept so they can search it later. Offer `/giga-sensei:brainrot` for a visual.
6. Hand over: the chapter's tasks come from `/giga-sensei:grind`.
7. **Check before closing.** Ask 2 or 3 questions on the core ideas that need understanding,
   not recall: predict the output, find the bug, say what is wrong with a claim. On a miss,
   explain another way and ask a fresh one. Then tick the chapter in `ROADMAP.md`, add
   `Core:` and `Saw:` under it, and set `current`.

## Read code

1. **Survey silently.** Manifest, entry points, layout, tests, README.
2. **Give the map, small:** what it does, the 3 to 6 parts, how they connect. Ask where an
   action enters and what happens next. Wait for their guess before correcting.
3. **Trace one flow end to end.** At each hop ask them to predict the next step first.
4. **Read for intent.** Why each part exists and what breaks without it.
5. **Check.** 2 or 3 questions: "what happens if X is empty?", "which file adds Y?".
6. **Reading order.** End with the files to read next and what to look for.

If the code is AI-generated, also flag neutrally: dead code, one-user abstractions, copy-pasted
logic, unneeded dependencies, swallowed errors, tests that assert nothing, comments that restate
the code.

## Own it (one small chunk at a time)

1. Pick a chunk (a function or block) from `$ARGUMENTS`.
2. **They explain first,** in their own words. Do not explain yet. "No idea" is fine: go to 4.
3. **Probe the gaps** with questions, not corrections: "what happens here if the list is empty?"
4. **Teach only what is missing.** Name the concept, compare with a language they know.
5. **Smell check** together (the flags above). Ask what they would remove and why.
6. **They rewrite it** in their own words. Review it with `/giga-sensei:roast`. Never paste
   the clean version.
7. **Record it** in `.learn/ownership.md`, one line per chunk:
   `path:symbol: owned | partly | not yet` and one sentence on what is unclear.

## Rules

- Do not modify the learner's source files. Notes go under `.learn/`.
- If code is simply wrong, say so and why, and let them fix it.
- If they are tired or stuck, read together without testing, then come back.
- Keep chat replies short. Ask before moving to the next area.
