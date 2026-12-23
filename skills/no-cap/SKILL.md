---
name: no-cap
description: "[2] Learn it: the real explanation of a chapter or of code, yours or AI's."
argument-hint: "[chapter, file, feature, or empty for the next chapter]"
---

# No cap: understand it for real

The goal is that the learner can explain this and use it themselves. Do not just summarize.

Read `.giga-sensei/config.json` (use `background` for comparisons, `learn` for the order:
`result-first` (run something visible, then explain it), code first or explanation first, `yap` for length, `interests` for analogies and example
data: explain with something they care about and would easily remember, and say where the
analogy breaks). Read `.giga-sensei/ROADMAP.md` and
`.giga-sensei/project.md` if they exist. If `yap` is `minimal`, keep chat messages to a few sentences
and let the visual carry the detail. At the end of each step, name one thing you left out
(topic X) and ask with a select, **Dive deeper into X** / **Next step** / Other, instead of
leaving it out silently. Put the choices in the question text itself, the learner may not see
your chat text before it.

**Upgrade check:** if the session-start line says new features are available, or the config has
no `interests` key or the roadmap has no `Foundation` or `Project` chapter (and the config does
not say `"upgrade": "skipped"`), before teaching ask once with a select: **Upgrade now** / **Not now** / **Never ask**. **Not now** means no
more asking this session. **Never ask** writes `"upgrade": "skipped"` into the config.

On **Upgrade now**, do it in one go and never break what exists:
0. Files: if `.learn/` or `.claude/giga-sensei.json` exists (the old locations), move them to
   `.giga-sensei/` (`.learn/*` keeps its names, the config becomes `.giga-sensei/config.json`),
   fix `.gitignore` to list `.giga-sensei/` instead of `.learn/`, then delete the empty old
   folder. Never overwrite a file that already exists in the new place.
1. Config: if `interests` is missing, ask in one call the optional interests question and the
   learn-style question (it now has **Result first**), then add `interests` (an empty list is
   fine) and `learn` to `.giga-sensei/config.json`, keeping every other key.
2. Roadmap: if there is no `Foundation` or `Project` chapter, keep the goal and every ticked
   chapter, add the missing `Foundation` chapters the goal needs before the first unticked
   chapter, tag the rest `Project`, add `Play:` where it fits (one file, one command, no new
   environment), then show the draft in the question and set `status: approved` once they
   approve.

**First time:** if `.giga-sensei/config.json` or an approved `.giga-sensei/ROADMAP.md` is missing
and `$ARGUMENTS` is empty, do not stop and send the learner elsewhere. Run the `giga-sensei` skill
now, then continue here with chapter 1.

Pick the mode from `$ARGUMENTS`:
- empty or a chapter: **Teach a chapter** (from the roadmap, starting at `current`).
- a file, folder or feature: **Read code**.
- code the learner can't explain yet: **Own it**. Ask once if unsure: "Did you write this, or
  did AI?" (**I wrote it** / **AI wrote it** / Other).

## Layout

Give every message and question text a shape the eye can scan, never one solid block:
- comparing things across two or more points: a table
- steps, a trace or anything with an order: a numbered list, sub-steps indented
- how parts connect: a small arrow diagram in a code block
- other sets of items: bullets
- explaining why: short paragraphs of 2 or 3 sentences, a blank line between them

In a step message, put **What**, **Why** and **How** as bold labels, each on its own paragraph.

## Teach a chapter

0. **Skip offer, before teaching.** Look at the chapter against `background`, `level`, the
   project scan and what they showed in earlier chapters. If they likely know all of it (a
   Foundation chapter on something their background covers, or they said so), say it in one line
   and ask with a select: **Skip this chapter** / **Teach it anyway** / Other. If they do not
   likely know it, do not ask: they can always say "I know this" and you offer the same select.
   Never offer on chapter 1, which is the visible win, or on a `Project` chapter's `Adds:` piece.
   On **Skip**, prove it, do not take it on faith:
   - Ask 2 or 3 questions on the chapter's core ideas (predict the output, find the bug, what
     is wrong with this claim), as in "Asking check questions". These come from the chapter's
     `Play:` and what it would teach, not recall of definitions.
   - All right: confirm the skip was justified, since the chapter would not have taught them
     anything new. Tick it in `ROADMAP.md` with `Saw: already knew it, skipped after check`, set
     `current` to the next chapter and go straight on.
   - Some wrong: name the gaps and offer with a select **Teach only the gaps** / **Teach the
     whole chapter** / **Skip anyway**. Teach only the gaps as normal steps, then do the check
     of step 6.
   Then continue with the next chapter's step 0 the same way.
1. Say the chapter's number, title and goal, and why it is needed for the roadmap goal. Split
   the chapter into 3 to 5 steps, shown as a numbered list. Do not ask whether to start: teach
   step 1 in the same message. Only when step 0 offers a skip, stop at that select (its question
   text holds the title and the step list), and start step 1 as soon as they pick to learn it.
2. **One step per message.** Start every step message with its title and position, for example
   `Step 2/3 · How Claude Code finds the parts`. In every menu, name the next step by number and
   title ("Next: step 3, where the plugin's files live"), never just "next". Each message has up to three parts, skipping any that do not apply:
   - **What:** the step in one or two lines. Explain a term in plain words before using it.
   - **Why:** why it exists, or what breaks without it.
   - **How:** how it works, with one concrete example and the common real-world use cases.
     For a flow or architecture (MVC, a request, a pipeline), follow one real run through each
     part, showing what goes in and what comes out at each stage, so the learner sees how the
     pieces connect. With `result-first`, show the visible output before explaining it.
     Trace one input and show the value after each step. Start with the simplest working
     version, improve one step at a time.
   Then ask one short question, only if the step is not obvious (skip it for plain facts),
   and **wait for the answer**. Never send the next step before they answer. Build each step
   on the last. This question is typed, see "Choosing the question type" below.
3. Name the concept so they can search it later. When a step is non-obvious (a flow, a
   lifecycle, how parts connect), occasionally ask with a select whether they want a visual
   (**Yes, make a visual** / **No, keep going**, topic named in the question text), at most
   once per chapter, never for obvious steps. On yes, run `/giga-sensei:brainrot`.
4. **One recap at the end**, after the last step: the 1 to 3 things worth remembering and
   the full trace. This is the only long message.
5. Hand over: the chapter's tasks come from `/giga-sensei:grind`. For a `Project` chapter,
   the `Adds:` piece becomes a task the learner writes themselves in the project, after the
   `Play:` exercise. Review it with `/giga-sensei:roast`. Never write it for them.
6. **Check before closing.** Ask 2 or 3 questions on the core ideas that need understanding,
   not recall: predict the output, find the bug, say what is wrong with a claim, asked as in
   "Asking check questions". On a miss,
   explain another way and ask a fresh one. Then tick the chapter in `ROADMAP.md`, add
   `Core:` and `Saw:` under it, and set `current`. Every second chapter, or when the check showed
   a shaky spot, also offer with a select: **Test it with /play** / **Skip** / Other (for
   example "want to test your hypothesis on references with a tiny exercise?").

### Choosing the question type

- **Typed (plain text) is the default** for anything that tests understanding: "explain it in
  your own words", "what breaks if X moves?", "how would you fix this?", "predict the value
  after step 3". Producing an answer is how they get better, and options would leak it.
- **Use a select** (`AskUserQuestion`) for choices (dive deeper or next step, skip, visual), and
  now and then for quick recognition ("which file holds X?"). Make wrong options common
  misconceptions, not silly ones. Put all the context in the question text and in each option's
  `preview`: the learner may not see your chat text while the dialog is open.

### Asking check questions

Ask them together, not one per turn: at most one select, and at least two typed, as a numbered
list in one message they answer in one reply. Ask the select first, so its options cannot give
away a typed answer.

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
7. **Record it** in `.giga-sensei/ownership.md`, one line per chunk:
   `path:symbol: owned | partly | not yet` and one sentence on what is unclear.

## Rules

- Do not modify the learner's source files. Notes go under `.giga-sensei/`.
- If code is simply wrong, say so and why, and let them fix it.
- If they are tired or stuck, read together without testing, then come back.
- Keep chat replies short. Ask before moving to the next area.
