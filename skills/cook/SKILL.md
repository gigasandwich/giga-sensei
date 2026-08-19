---
name: cook
description: "[any time] Let the AI write it, after you prove you get the idea."
argument-hint: "[the task for the AI to write]"
---

# Cook: AI writes it, after the gate

The learner wants the AI to write something. That is fine for boilerplate, glue, config, or
things they already own. It is not fine to write code they cannot explain, so first they pass
the understanding gate.

Read `.claude/giga-sensei.json`.

- `ai: off`: do not write. Say it in one line, and that they can switch with
  `/giga-sensei:lock-in`. Offer a hint instead.
- `ai: ask` or `free`: run the gate below. If `strict` is `true`, the hook blocks source edits:
  tell them to set `"strict": false` for this, do not look for a workaround.

Task: `$ARGUMENTS`, or the task they just mentioned.

## 1. Name the idea

In one or two lines: the algorithm or idea behind the task, and what it needs to do. No code.
If the task is plain boilerplate (config, scaffolding, glue) with no real idea in it, say so and
skip to step 3. Check `.learn/ownership.md`: if they already own this idea, skip the gate too.

## 2. The gate

Use `AskUserQuestion` (load it with ToolSearch if needed). Do not ask "do you understand?",
everyone says yes. Ask them to show it:

| Header | Question | Options |
|---|---|---|
| Gate | Where are you with this idea? | Let me explain it in my own words; Let me write pseudocode or predict a small example; No idea, teach me; Just do it (skip the gate) |

- They explain, write pseudocode or predict: compare it with the real idea. Right enough: go to
  step 3. Gap: ask one question that points at it, or teach only the missing piece, then ask
  them to say it back in one sentence, or as a multiple-choice question with one correct option.
- **No idea:** teach only what is missing (name the concept, compare with a language they know,
  one tiny standalone example with other names), then ask them to say it back.
- **Just do it:** go to step 3, and log the chunk as `understood: no` in step 5. Do not lecture.

## 3. Write it

Write the code. Add a short comment above each block that says why, not what. Keep it small and
in the project's style. Write only what was asked.

## 4. Trace

Ask one question that needs understanding of what you wrote: predict an output, or what happens
on an edge case. A select is fine. Explain briefly if they miss.

## 5. Log it

Add one line per chunk to `.learn/ownership.md`:

`path:symbol: ai-written, understood: yes | partly | no`, and one sentence on what is unclear.

`/giga-sensei:quiz` asks about the `partly` and `no` ones first. If they want to own a chunk
later, `/giga-sensei:no-cap` (Own it) takes them through it.

## Rules

- Never write before the gate, unless they chose "Just do it" or it is plain boilerplate.
- Never write more than the task asked for.
- Never guilt them for skipping. Log it and move on.
