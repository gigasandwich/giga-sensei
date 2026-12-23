Learn something quick with AI, and still be able to play with the codebase one week later even without it.

Built for [Claude Code](https://claude.com/claude-code), with early Codex support (see [INSTALL.codex.md](INSTALL.codex.md)).

**Visual explanations:** for non-obvious topics (data flows, hook lifecycles, how parts connect) it can build a short visual page, and it sometimes asks if you want one. See `brainrot`.

## Why

Code you didn't write is code you don't understand. **Write it yourself whenever you can:** a mistake you made is one you remember. Use `cook` for the boring parts, not the parts you want to learn.

## Install

```
/plugin marketplace add gigasandwich/giga-sensei
/plugin install giga-sensei@giga-sensei
/giga-sensei
/output-style        # pick giga-sensei:tutor
```

Codex: see [INSTALL.codex.md](INSTALL.codex.md).

## Update

```
/plugin marketplace update giga-sensei
/plugin update giga-sensei@giga-sensei
```

Then restart Claude Code. Your `.giga-sensei/` files are kept; if they come from an older version, it offers to upgrade them.

Codex (not tested end to end):

```bash
codex plugin marketplace upgrade giga-sensei
codex plugin add giga-sensei --marketplace giga-sensei
```

## The path

Prefix: `/giga-sensei:`. Steps 1 to 5 repeat per chapter. See [EXAMPLES.md](EXAMPLES.md).

| | Command | |
|---|---|---|
| **1** | `giga-sensei` | Start here. Sets you up the first time (goal, roadmap), then keeps going. |
| **2** | `no-cap` | Real what / why / how, of a chapter or of code (yours or AI's). |
| **3** | `grind` | Small tasks for you in `TODO.md`. Never the solution. |
| **4** | `roast` | Critique without rewriting. |
| **5** | `quiz` | Test what stuck, now or a week later. |
| any | `cook` | AI writes it, after you explain the idea. |
| any | `play` | Test an idea in a tiny playground exercise, to see if you really get it. |
| any | `brainrot` | Quick visual summary. |
| any | `yap` | `minimal` or `normal` replies. |
| any | `let-him-cook` | `on` or `off`: whether the AI may write your code (strict mode). |

`brainrot` is worth using on complex topics: a data flow, a hook lifecycle or how parts connect is much faster to grasp as a diagram than as text. Skip it for obvious things, a visual of something you already get just gets annoying.

## AI use

One switch: `/giga-sensei:let-him-cook on|off` (sets `strict` in `.giga-sensei/config.json`).

- `off`: AI hints and reviews only. Strict mode on, a hook blocks source edits.
- `on` (default): AI writes only via `cook`, after you explain the idea. "Just do it" works but gets logged.

AI-written code is logged in `.giga-sensei/ownership.md`. `quiz` asks about it first.

## Strict mode

`"strict": true` blocks edits to source files. Needs Node.js. Edit tools only, so not a sandbox. Options: `allowPaths`, `extraProtectedExtensions`.

## Files

`.giga-sensei/`: `ROADMAP.md`, `ownership.md`, `project.md`, `visuals/`.

## License

MIT
