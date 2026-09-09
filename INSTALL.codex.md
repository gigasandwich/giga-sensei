# giga-sensei for Codex

Codex support is new and has not been tested end to end. Check the steps below and open an issue if something differs.

## Install

Needs a Codex CLI build with plugin marketplace support (see https://developers.openai.com/codex/plugins/build).

```bash
codex plugin marketplace add gigasandwich/learn-dont-vibe
codex plugin add giga-sensei --marketplace giga-sensei
```

Plugin hooks need a one-time trust approval. Until you approve them, strict mode and the session status line do not run.

## Differences from Claude Code

- Commands start with `$` instead of `/`: `$giga-sensei`, `$no-cap`, `$let-him-cook off`.
- The `tutor` output style is a Claude Code feature and is not loaded. The skills still teach one step at a time, but the full tutor rules (hints before answers, `TODO.md` tasks) only apply in Claude Code.
- Selects use the `AskUserQuestion` tool, which Codex does not have. The skills fall back to short numbered lists.
- Strict mode blocks `apply_patch` calls that touch source files. It does not block shell commands that write files, so it is a guardrail, not a sandbox.

## Verify

1. Start a Codex session in a project and run `$giga-sensei`. It should ask what you want to learn.
2. Run `$let-him-cook off`, then ask the agent to edit a `.py` file. The edit should be refused.
3. Run `$let-him-cook on` to switch it back.

Requires Node.js on PATH for the hooks.
