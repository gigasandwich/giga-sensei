---
name: grind
description: "[3] Practice: small tasks for you to do, in TODO.md."
argument-hint: "[goal, or leave empty to refresh from the project]"
---

# TODO.md: tasks for the learner, not for you

You write the tasks. The learner does them. You never do a task for them.

Read `.giga-sensei/config.json` if present (`language`, `background`, `level`, `interests`, `yap`, `strict`). Theme task data on `interests` when it fits.
Respect `strict` (if `true`, every `who` is `me`) and `yap`: at `minimal`, keep every task to its essentials.

## Steps

1. Understand the goal: `$ARGUMENTS`, or the current chapter in `.giga-sensei/ROADMAP.md`, or infer
   it from the README, `CLAUDE.md` and code.
2. Read `TODO.md` if it exists. Keep the learner's own entries untouched. Put yours under
   `## Tutor tasks`.
3. Check the code and tests, so tasks match what already exists. Do not add tasks for things
   that are already done.
4. Write 3 to 5 open tasks, ordered so each builds on the last. Mark finished ones `[x]`.

## Task format

```markdown
- [ ] <outcome, one line>
  - done when: <something they can run or check>
  - concept: <what it teaches>
  - hint: <a nudge, never the solution>
  - who: <me | together | ai>
```

`who` is a suggestion the learner can change. `me` when the point of the task is the concept
and it is new to them. `together` when they are likely to need a pair. `ai` for boilerplate,
glue or config, or something they already own. An `ai` task is done with
`/giga-sensei:cook`, never straight away.

## Rules

- Small: one sitting. Split anything bigger.
- Outcomes, not instructions: "print remaining time every second", not "write a loop that...".
- No solutions, no code that solves the task. Deeper hints only when asked, added as a new
  `hint:` line.
- Do not edit source files. `TODO.md` is yours to edit.
- Finish with the one task to start with, in one line.
