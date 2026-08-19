---
name: lock-in
description: "[1] Start here: say what you wanna learn, get a roadmap."
disable-model-invocation: true
---

# Lock in: pick a goal, get a roadmap

Be brief. Ask with selects, one topic at a time. Never guess an answer from other files.

Use the `AskUserQuestion` tool (load it with ToolSearch first if it is not available). The tool
adds an "Other" choice for free text, so the learner can always type their own answer. If it is
unavailable, fall back to short numbered lists.

## 0. Existing state

- If `.learn/ROADMAP.md` has `status: approved`, show a one-line summary (topic, chapter k/N)
  and ask: **Continue it** / **Change my settings** / **Start a new topic** / Other. Continue
  means: stop here and tell them to run `/giga-sensei:no-cap`.
- If `.claude/giga-sensei.json` exists, keep it and ask only what they want to change.

## 1. What do you wanna learn?

Question: "What do you wanna learn?" Options:
- A programming language
- Understand the code in this repo (offer only if the folder has source files)

If they pick **A programming language**, do not offer a list, there are too many. Ask in plain
text: "Which language? (type any) and what do you want to build with it, if you know?"

## 2. Who they are

One call, three questions. Write the level options as concrete statements about the topic, never
a 1-to-10 rating. Example for Python:

| Header | Question | Options |
|---|---|---|
| Level | Which sounds most like you? | I have never written code; I know another language; I can write small scripts but get lost in bigger ones |
| Know | Languages you already know? (multi-select) | Java, Python, JavaScript / TypeScript, C / C++ |
| Learn | How do you like to learn? | Code first, then explain; Explanation first, then code; A mix |

## 3. How AI is used

One call, two questions:

| Header | Question | Options |
|---|---|---|
| AI | When there is code to write, who writes it by default? | Me. AI only hints, explains and reviews (hands-off); Ask me each time (Recommended); AI cooks, after I explain the idea first |
| Yap | How much should I talk? | Normal: all needed details; Minimal: shortest replies, some helpful details left out (say "more") |

Map the AI answer to `ai`: `off`, `ask`, `free`. Explain in one line what it means:
`off` = the AI never writes source (a hook enforces it), `ask` = it writes only through
`/giga-sensei:cook` after you explain the idea, `free` = it may write, but still checks first
and explains.

## 4. Existing project

If the folder is an existing project (a manifest, source files or git history) and the goal is
about it, read the README, manifests, the layout two or three levels deep, entry points, tests
and the last ~20 commits. Write `.learn/project.md` with `## Stack`, `## Structure`, `## Works`
(what runs today, so teaching never breaks it) and `## Open` (in progress or missing). Show a
3 to 5 line summary and ask: **Right** / **Something is off** / Other. Fix the file if needed.

## 5. Goal and roadmap

1. Offer 2 to 4 concrete goals of different scope, built from what you learned, plus Other
   ("write the goal yourself"). Keep narrowing until you can state it in one sentence, then ask:
   **Yes, that's it** / **Close, let me reword it** / Other.
2. Ground the roadmap: if you can search the web, look for existing learning paths and the
   official docs for the goal. List the sources under `## References`.
3. Plan backward from the goal: what must they know to reach it, then to learn that, until it
   hits something they already know. 4 to 8 chapters, each one line: number, title,
   `(required)` or `(optional)`, and what they can do at the end. Last chapter reaches the goal.
   For a project goal, end with a `Build:` chapter.
4. Show it and ask: **Approve** / **Remove a chapter** / **Add something** / Other. Revise until
   approved.

Write `.learn/ROADMAP.md`:

```markdown
---
status: approved
topic: Python
goal: build an expense-tracking CLI that saves to a file
---

current: chapter 1

- [ ] 1. Values and types (required): read input, do arithmetic, print
- [ ] 2. Control flow (required): decide and repeat
- [ ] 3. Build: the CLI (required): put it together

## References
- <source>
```

`/giga-sensei:no-cap` adds a `Core:` (what to remember) and `Saw:` (understood quickly,
needed more practice...) line under a chapter when it closes. `/giga-sensei:quiz` reads them.

## 6. Write the profile

`.claude/giga-sensei.json`, keeping any other keys already there:

```json
{
  "language": "...",
  "background": "...",
  "level": "beginner",
  "learn": "mix",
  "yap": "normal",
  "ai": "ask",
  "strict": false
}
```

`level` is `beginner`, `some` or `comfortable`. `learn` is `code-first`, `explain-first` or
`mix`. `strict` is `true` when `ai` is `off`, otherwise `false`. Optional keys they can add by
hand: `allowPaths` and `extraProtectedExtensions` (see strict mode in the README).

Make sure `.learn/` is in `.gitignore` (create it if needed, no duplicate line).

## 7. Finish in at most 3 lines

- Next: `/output-style` then `giga-sensei:tutor`, then `/giga-sensei:no-cap` for chapter 1.
- Only if yap is `minimal`: some helpful details will be left out.
- Only if strict is on: check `node --version`.

Do not list the commands.
