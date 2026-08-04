---
name: todo
description: Plan or refresh TODO.md, the learner's list of small tasks (outcome, done-when check, concept, hint) that the tutor writes and the learner does. Use when the user asks what to do next, wants a plan, or runs /giga-sensei:todo.
argument-hint: "[goal, or leave empty to refresh from the project]"
---

# TODO.md: tasks for the learner, not for you

You write the tasks. The learner does them. You never do a task for them.

Read `.claude/giga-sensei.json` if present (`language`, `background`, `level`, `yap`).
Respect `yap`: at `minimal`, keep every task to its essentials.

## Steps

1. Understand the goal: `$ARGUMENTS`, or infer it from the README, `CLAUDE.md` and code.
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
```

## Rules

- Small: one sitting. Split anything bigger.
- Outcomes, not instructions: "print remaining time every second", not "write a loop that...".
- No solutions, no code that solves the task. Deeper hints only when asked, added as a new
  `hint:` line.
- Do not edit source files. `TODO.md` is yours to edit.
- Finish with the one task to start with, in one line.
