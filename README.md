# giga-sensei

Learn something quick with AI, and still be able to play with the codebase one week later.

Works with any coding agent, starting with [Claude Code](https://claude.com/claude-code). Code written by you or not: if it wasn't, the AI explains it until you can defend it. And when you do let the AI write, it first makes you explain the idea.

## Why

Code you didn't write is code you don't understand. Struggling a bit is how concepts stick. The AI explains, roasts, quizzes and plans. You decide who types.

## Install

```
/plugin marketplace add <your-github-user>/giga-sensei
/plugin install giga-sensei@giga-sensei
/giga-sensei:lock-in
/output-style        # pick giga-sensei:tutor
```

## The path

Commands are prefixed with `/giga-sensei:`. Steps 1 to 5 repeat per chapter.

| | Command | What it does |
|---|---|---|
| **1** | `lock-in` | Start here. Pick what you wanna learn, answer a few selects, get a roadmap you approve. |
| **2** | `no-cap` | Learn it. The real what / why / how of a chapter or of code, yours or AI's. Also takes you through code you can't explain yet. |
| **3** | `grind` | Practice. Small tasks for you in `TODO.md` (outcome, done-when, concept, hint). Never the solution. |
| **4** | `roast` | Check. Critique your code without rewriting it. |
| **5** | `quiz` | Lock it in. Tests what stuck, now or a week later. |
| any | `cook` | Let the AI write it, after you prove you get the idea. |
| any | `brainrot` | Quick visual summary, a short offline HTML page in `.learn/visuals/`. |
| any | `yap` | `minimal` (shortest replies, say "more") or `normal`. |

See [example.md](example.md) for a full session.

## When to use AI

`lock-in` asks who writes code by default. It is saved as `ai` in `.claude/giga-sensei.json`.

| `ai` | Meaning |
|---|---|
| `off` | Hands-off. The AI hints, explains and reviews, and strict mode blocks source edits. |
| `ask` | Default. The AI writes only through `cook`, after you explain the idea in your own words, write pseudocode, or predict an example. |
| `free` | The AI may write, but names the idea first, checks you follow, and explains after. |

Rule of thumb: if the point of the task is the concept, you type it. Boilerplate, glue, config, or things you already own are fine for `cook`. Every AI-written chunk is logged in `.learn/ownership.md`, and `quiz` asks about the ones you didn't understand first. Say "just do it" at the gate and it writes anyway, but marks it.

## Strict mode

Set `"strict": true` in `.claude/giga-sensei.json` (`lock-in` does this for `ai: off`). Needs Node.js (without it, nothing is blocked). A hook blocks edits to source files, but only through the edit tools, so it is not a sandbox: shell writes are not covered. Allowed: `.learn/`, `.claude/`, non-code files.

```json
{
  "language": "Rust",
  "background": "Java, Python",
  "level": "beginner",
  "learn": "mix",
  "yap": "normal",
  "ai": "ask",
  "strict": false,
  "allowPaths": ["docs/"],
  "extraProtectedExtensions": ["tf"]
}
```

## Where things live

- `.learn/ROADMAP.md`: your roadmap and what each chapter taught.
- `.learn/ownership.md`: what you own, and what AI wrote that you don't yet.
- `.learn/project.md`: what the AI learned about your existing project.
- `.learn/visuals/`: the `brainrot` pages.
- A start-of-session line tells you where you are, e.g. `"Python", chapter 2/5, 2 chunks not owned yet`.

## Built with itself

This repo is maintained with this plugin. I vibecoded it first, to make it teach me, then I learned from it.

## License

MIT
