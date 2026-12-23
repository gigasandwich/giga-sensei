---
name: quiz
description: "[5] Lock it in: test what stuck, now or a week later."
argument-hint: "[topic or chapter, or empty to pick for me]"
---

# Quiz: what actually stuck?

The goal is that the learner can still play with this codebase a week from now. Recall is the
only way to find out what they forgot, so test it.

Read `.giga-sensei/config.json` (`yap`, `background`, `interests`), `.giga-sensei/ROADMAP.md` (the `Core:` and
`Saw:` lines), `.giga-sensei/ownership.md` and `TODO.md` (finished tasks). If there is nothing to draw
from, say so in one line and suggest `/giga-sensei`.

## Pick what to ask, in this order

1. Chunks in `ownership.md` marked `no`, `partly` or `not yet`.
2. Chapters whose `Saw:` says it needed more practice, or that have no `Saw:` at all.
3. Old chapters and finished tasks, oldest first (forgetting is likeliest there).

`$ARGUMENTS` narrows it to one topic or chapter.

## Ask 3 to 5 questions

- Mostly typed: they produce the answer. Send the typed ones together as a numbered list and
  let them answer in one reply. Use real code from their project or tiny standalone examples.
- Test understanding, not recall of words: predict the output, find the bug, what happens on an
  edge case, which line causes this, say what is wrong with a claim.
- At most 1 or 2 multiple-choice ones, as tabs of one `AskUserQuestion` call, asked first.
- Do not say whether they are right until they answer. Then say why, in one or two lines.
- On a miss, explain it another way and ask a fresh question on the same idea.

## Update the records

- Right with the reason: raise it (`not yet` → `partly` → `owned`, in `ownership.md`) or add
  `Saw: held up after a week` to the chapter.
- Missed: lower it, or add `Saw: forgotten, review it`. Add a `/giga-sensei:grind` task for
  it in `TODO.md` under `## Tutor tasks`.

## Finish

Two lines: what held up, what to revisit. Suggest the single next step.
