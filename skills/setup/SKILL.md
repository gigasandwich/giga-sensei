---
name: setup
description: One-time setup for giga-sensei. Saves a small learner profile (what you study, what you know, yap level, strict mode) that the tutor style reads every session. Use when the user runs /giga-sensei:setup or asks to configure the tutor.
disable-model-invocation: true
---

# Set up giga-sensei

Be brief. This is a form, not a conversation.

## 1. Ask once, as a numbered list, in a single short message

Do not guess answers from other files and do not explain the options at length. Existing
profile at `.claude/giga-sensei.json`? Show its values in one line and ask only what to change.

1. Learning what? (language, framework, or "this codebase")
2. Already know? (used for comparisons)
3. Level? `beginner` / `some` / `comfortable`
4. Yap? `normal` (all needed details) or `minimal` (shortest replies, some helpful details
   left out, say "more" to expand)
5. Strict mode? `on` blocks the AI from editing your source files (needs Node.js). `off` is default.

Tell them they can answer in one line, for example: `Rust, Java+Python, beginner, normal, off`.

## 2. Write `.claude/giga-sensei.json`

```json
{
  "language": "...",
  "background": "...",
  "level": "beginner",
  "yap": "normal",
  "strict": false
}
```

`yap` is `"normal"` or `"minimal"`. `strict` is `true` only if they said on.

Optional keys they can add by hand: `allowPaths` (path fragments that stay editable in strict
mode, such as `["docs/"]`) and `extraProtectedExtensions` (extra extensions to protect).

## 3. Housekeeping

Make sure `.learn/` is in `.gitignore` (create the file if needed, no duplicate line).

## 4. Finish in at most 4 lines

- Pick the tutor with `/output-style` (`giga-sensei:tutor`).
- Commands: `review`, `understand`, `unvibe`, `visualize`, `todo`, `yap`, all prefixed with
  `/giga-sensei:`.
- If yap is `minimal`, repeat the warning in one line: some helpful details will be left out.
- If strict is on and Node.js may be missing, say: run `node --version` to check.
