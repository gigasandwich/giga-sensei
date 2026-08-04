# giga-sensei

A [Claude Code](https://claude.com/claude-code) plugin that turns your coding agent into a **tutor**, not a code vending machine.

You can still ask it anything. It just won't hand you the answer to your own exercise before you've had a go.

## What you get

| Piece | What it does |
|---|---|
| **`tutor` output style** | Always-on teaching behavior: hints before answers, errors explained but not fixed, comparisons to languages you already know, no editing your source files. |
| **`/giga-sensei:setup`** | One short form (what you're learning, what you know, yap level, strict mode) saved to a small profile. |
| **`TODO.md` task list** | The tutor writes small tasks (outcome, "done when" check, concept, hint) and you do them. No `TODO(human)` blanks inside your code, and never the solution. `/giga-sensei:todo` plans or refreshes it. |
| **Yap level** | `/giga-sensei:yap minimal` for the shortest replies (it warns you that some helpful details are left out; say "more" to expand), or `normal` for all necessary details. |
| **`/giga-sensei:review`** | Critique your code for idiom, correctness, ownership and design, **without rewriting it**. |
| **`/giga-sensei:understand`** | Learn how a codebase works (including a vibecoded one) by predicting, tracing flows and answering check questions. |
| **`/giga-sensei:unvibe`** | Take code you didn't write and make it yours: you explain it, the gaps get probed, you rewrite it. |
| **`/giga-sensei:visualize`** | A short, self-contained HTML page that explains an idea visually. Generated automatically after non-trivial explanations in tutor mode. |
| **Strict mode** *(optional)* | A hook that blocks the agent from editing your source files, so the rule is enforced, not just requested. |

## Install

```
/plugin marketplace add <your-github-user>/giga-sensei
/plugin install giga-sensei@giga-sensei
```

Then, in the project you are learning in:

```
/giga-sensei:setup
/output-style        # pick "tutor" from giga-sensei
```

That's it. Ask questions, write your code, say "review" when you want a critique.

## How a session looks

1. You hit a compiler error. The tutor says what the error means and which concept is behind it, and asks a question that points at the cause. You fix it.
2. You ask for a concept ("why can't I use this value twice?"). You get a short answer, a name for the concept, a standalone example on *different* code, and a visual in `.learn/visuals/`.
3. You say **review**. You get 5 to 8 findings grouped by severity, each ending with a question. Nothing is rewritten.
4. You inherit a messy AI-generated module. `/giga-sensei:unvibe` has you explain it chunk by chunk, then rewrite it yourself. Progress is tracked in `.learn/ownership.md`.

If you really want an answer, ask for it plainly. The tutor gives it, with the reasoning. The rule is about *your code*, not about concepts.

## Understanding vibecoded codebases

Vibecoding got you something that runs but that you can't explain? Two skills are for that:

- **`understand`** builds a mental model: a short map, one flow traced end to end, prediction questions before reveals, and a reading order. It also flags things to be suspicious of: dead code, layers that only forward calls, copy-paste, swallowed errors, tests that cannot fail.
- **`unvibe`** moves ownership of specific chunks to you and records which parts you own, partly own, or don't yet.

## Visual explainers

After a non-trivial explanation the tutor writes a single offline HTML file (inline CSS and SVG, no network) to `.learn/visuals/`, with one diagram, a few callouts and an optional exercise, and mentions the path. Open it in a browser. Add `.learn/` to `.gitignore` (`setup` does this for you).

## Strict mode

Instructions can be forgotten. A hook can't.

Set `"strict": true` in `.claude/giga-sensei.json` (or say yes during setup). A `PreToolUse` hook then blocks Write, Edit, MultiEdit and NotebookEdit on source-code files in your project. It still allows notes and visuals under `.learn/`, config under `.claude/`, and non-code files such as docs.

```json
{
  "language": "Rust",
  "background": "Java, Python",
  "level": "beginner",
  "yap": "normal",
  "strict": true,
  "allowPaths": ["docs/"],
  "extraProtectedExtensions": ["tf"]
}
```

Limits, stated plainly:
- Needs **Node.js** on your machine. Without it the hook fails and does *not* block anything.
- It guards the file-editing tools. An agent could still write files through the shell. The tutor style tells it not to, and the block message says so, but this is not a sandbox.
- It decides by file extension, so a code file with an unusual extension needs `extraProtectedExtensions`.

## Who this is for

People who want to get good at programming with an AI around. If you want an agent that ships features for you, this is the opposite of what you need, and that's the point.

## Yes, recursively

This repo has also been maintained using this plugin. I vibecoded it first, to make it teach me, and then I learned from it.

## How using it improved it

The plugin is improved by using it on a real project (a Rust Pomodoro timer):

- **v0.2.0:** the first `setup` run was too wordy, so setup is now a short form and there is
  a **yap level** (`minimal` / `normal`). The style's description in the `/output-style` list
  was reworded to match the built-in ones. Tasks now live in a **`TODO.md`** instead of
  blanks inside the code.

## Layout

```
.claude-plugin/plugin.json        plugin manifest
.claude-plugin/marketplace.json   makes this repo installable as a marketplace
output-styles/tutor.md            the tutor behavior
skills/setup|review|understand|unvibe|visualize|todo|yap/SKILL.md
hooks/hooks.json, hooks/guard.js  optional strict mode
```

## Status

Early (v0.2.0). Expect rough edges, and tell me where the tutor got it wrong.

## License

MIT
