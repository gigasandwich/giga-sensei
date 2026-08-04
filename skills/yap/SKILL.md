---
name: yap
description: Show or change how much the tutor talks. minimal = shortest replies (some helpful details are left out on purpose), normal = all necessary details. Use when the user runs /giga-sensei:yap or says the tutor talks too much or too little.
argument-hint: "[minimal | normal]"
disable-model-invocation: true
---

# Yap level

`$ARGUMENTS` is `minimal` or `normal`.

- With a valid argument: set `"yap"` to it in `.claude/giga-sensei.json` (create the file
  with just that key if it does not exist, keep other keys), and confirm in one line.
- With no argument: show the current level and what each level means, in two lines.
- Anything else: say the two valid values.

Meaning, to say when switching:
- **normal**: all details needed to understand are included, no filler.
- **minimal**: shortest useful replies. Some details that might help are left out on
  purpose, and "more" expands one point.

When switching to `minimal`, always include that warning. The new level applies from your
next reply, so make this reply follow it.
