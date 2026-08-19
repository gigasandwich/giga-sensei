---
name: yap
description: Set reply length: minimal (shortest, some details left out) or normal.
argument-hint: "[minimal | normal]"
disable-model-invocation: true
---

# Yap level

`$ARGUMENTS` is `minimal` or `normal`.

- With a valid argument: set `"yap"` to it in `.claude/giga-sensei.json` (create the file
  with just that key if it does not exist, keep other keys), and confirm in one line.
- With no argument: use the `AskUserQuestion` tool (load it with ToolSearch if needed) with
  one question and two options, Normal and Minimal, with the current level marked, then
  apply the pick. If the tool is unavailable, show the current level in one line.
- Anything else: say the two valid values.

Meaning, to say when switching:
- **normal**: all details needed to understand are included, no filler.
- **minimal**: shortest useful replies. Some details that might help are left out on
  purpose, and "more" expands one point.

When switching to `minimal`, always include that warning. The new level applies from your
next reply, so make this reply follow it.
