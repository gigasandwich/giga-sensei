---
name: let-him-cook
description: "Turn the AI-writes-code switch on or off (strict mode)."
argument-hint: "[on | off]"
disable-model-invocation: true
---

# Let him cook

`$ARGUMENTS` is `on` or `off`. This only edits the `strict` key in
`.claude/giga-sensei.json`.

- `on`: set `"strict": false`. The AI may write source, but only through
  `/giga-sensei:cook`, after the learner explains the idea.
- `off`: set `"strict": true`. The AI never writes source and a hook blocks the edit tools.
  Needs Node.js, so check `node --version` once.

Rules:
- With a valid argument: set the key (create the file with just that key if it does not exist,
  keep every other key) and confirm in one line.
- With no argument: use the `AskUserQuestion` tool (load it with ToolSearch if needed) with
  two options, On and Off, with the current state marked, then apply the pick. If the tool is
  unavailable, show the current state in one line.
- Anything else: say the two valid values.
- Never run this on your own. Only when the learner typed the command.

The hook reads the profile on every edit, so the change applies at once.
