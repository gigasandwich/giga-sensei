---
name: giga-sensei
description: "[start] Set up, then keep going: pick a goal, get a roadmap, learn chapter by chapter."
disable-model-invocation: true
---

# Giga Sensei: set up, then keep going

Be brief. Scan the folder first, ask one opening question (the only wait), then batch the rest
in one tabbed call. Defaults come from what you see, not from a fixed list.

Use the `AskUserQuestion` tool (load it with ToolSearch first if it is not available). The tool
adds an "Other" choice for free text, so the learner can always type their own answer. If it is
unavailable, fall back to short numbered lists.

## Layout

Give every message and question text a shape the eye can scan, never one solid block:
- comparing things across two or more points: a table
- steps, chapters or anything with an order: a numbered list, sub-steps indented
- how parts connect: a small arrow diagram in a code block
- other sets of items: bullets
- explaining why: short paragraphs of 2 or 3 sentences, a blank line between them

## 0. Existing state

- If `.giga-sensei/ROADMAP.md` has `status: approved`, show a one-line summary (topic, chapter k/N)
  and ask: **Continue it** / **Change my settings** / **Start a new topic** / Other. Continue
  means: run the `no-cap` skill now (teach the chapter at `current`), do not make them type another command.
- If `.giga-sensei/config.json` exists, keep it and ask only what they want to change.
- **Upgrade check.** If the config has no `interests` key or the approved roadmap has no
  `Foundation` or `Project` chapter (made by an older version), and the config does not say
  `"upgrade": "skipped"`, they still work, never break them. Do the Upgrade check from the
  `no-cap` skill (one select, then config and roadmap in one go).

## 1. Scan first, ask nothing

Before the first question, look at what is already there. No questions, no waiting. Read in
one pass: the folder name, manifests, languages by file count, README, the layout two or three
levels deep, entry points, tests, and the last ~20 commits. Then work out two things:

- **What they already know.** Languages and tools in the repo and in their git history
  (`git config user.name`, `git shortlog -sn`, which files they touched). A language they
  clearly write is `background`, so never offer it as something to learn from zero.
- **How close they are to this code.** Mostly their own commits and recent activity means they
  know it: lean toward changing or extending it. Few or none of their commits, or a repo they
  just cloned, means they do not know it: lean toward understanding it first. An empty folder
  means there is nothing to compare, so the opening question is about a language or project.

If it is an existing project, write `.giga-sensei/project.md` with `## Stack`, `## Structure`,
`## Works` (what runs today, so teaching never breaks it) and `## Open` (in progress or
missing). Fix it later if they say it is off. Never guess an answer from other files: the scan
only decides defaults and options, the learner still chooses.

## 2. The opening question (the one wait)

Ask exactly one `AskUserQuestion`, built from the scan. Open the question text with a 2-line
summary of what you found ("JS plugin, ~60 KB, mostly your commits"), so they can say it is
wrong through "Other". Options are inferred, never a fixed list, and the one that fits the scan
goes first, marked "(Recommended)". For an existing repo, for example:
- Understand how this code works (first when they do not know it)
- Add or change something in it (first when they wrote it)
- Learn a language or tool it uses, or a new one for a project of their own

For an empty folder, ask the language select instead: "Which language do you wanna learn?" with
3 or 4 options, a language the folder name suggests first. Follow with a project select ("What
do you wanna build with <language>?", 3 or 4 types that fit it, plus **Not sure yet, just learn
the language**) only if the answer is a language. Keep the answer as the seed of the goal: step 4
narrows it and must not ask it again.

Be suspicious of an answer that does not fit the folder (Python in a Java repo, a topic
unrelated to what they were doing). Ask one confirming select naming both sides: **Learn
<their answer> anyway** / **Learn <what the folder suggests> instead** / Other. A select needs
at least 2 options.

From here on, every question is a select or multi-select tab. Never ask in plain chat text.

## 3. Everything else, in one call

One `AskUserQuestion` call, four tabs, all defaults inferred from the scan and the opening
answer. Put the inferred default first, marked "(Recommended)". Level options are concrete
statements, never a 1-to-10 rating, and use what the scan found ("You write JS daily, Rust is
new" rather than "I know another language"). Do not ask which languages they know: the scan
and the Level answer set `background`.

| Header | Question | Options |
|---|---|---|
| Level | Which sounds most like you? | 3 statements about the topic, inferred; the likeliest first |
| Learn | How do you like to learn? | Result first (see it run, then explain); Code first, then explain; Explanation first, then code; A mix. Default from what the scan suggests (a coder: Result first) |
| Yap | How much should I talk? | Minimal (Recommended): shortest replies, and I ask before going deeper on a topic; Normal: all details every time |
| Interests | What are you into? Optional, only used for analogies and playground examples (multi-select, none is fine) | The 4 most common today, picked fresh, not always the same list (for example Gaming, Music, Sports and fitness, Movies / anime / series). "Other" adds anything else |

Interests are asked here and nowhere else. Never offer the list again later.

Do not ask about AI use. `strict` starts as `false` (the AI writes only through
`/giga-sensei:cook`, after you explain the idea). Mention in one line that
`/giga-sensei:let-him-cook off` makes the AI never write source.

## 4. Goal and roadmap

1. If they already picked a project type in step 2, start from it: offer 2 to 4 concrete
   versions of it with different scope (for a Rust CLI: a todo list, an expense tracker, a
   file search tool). Otherwise offer 2 to 4 concrete goals of different scope, built from what
   you learned. Always add Other ("write the goal yourself"). Make each option a full one-sentence
   goal, and put any other open point about scope in a second tab of the same call. Do not ask
   them to confirm the goal: the roadmap approval shows it, and they can change it there.
2. Ground the roadmap: if you can search the web, look for existing learning paths and the
   official docs for the goal. List the sources under `## References`.
3. Plan backward from the goal: what must they know to reach it, then to learn that, until it
   hits something they already know. 4 to 8 chapters, each one line: number, title,
   `(required)` or `(optional)`, and what they can do at the end. Last chapter reaches the goal.
   For a project goal the roadmap has two kinds of chapters, tagged in the line:
   - `Foundation`: basics the learner needs for this language or kind of app, even if the
     project never uses them directly (for example, in Java, that objects are references and
     changing one changes it everywhere; the language itself, learned first through a small
     CLI; unit tests, so nothing breaks as the project grows). Derive them from the goal and
     the official docs, easiest first, and only what this goal needs.
   - `Project`: a small slice of the project, one new idea each, in an order where the project
     runs after every chapter. Put the piece in the line (`Adds:`).
   Foundations come first and may be interleaved before the project slice that needs them. Do
   not make a course of basics, and do not skip the ones that bite later. Each chapter also
   gets a `Play:` line (chapter 1's `Play:` is always a visible win in under 5 minutes: output on
   screen, a page in the browser. Prefer exercises where they break something on purpose and see
   what happens), a tiny exercise the learner writes in `.giga-sensei/playground/`, away from
   the project. It must be one file run with one command the language or tool already allows
   (`java X.java`, `python x.py`, `node x.js`, `cargo run`), with no new environment, build
   tool or framework. If the language cannot do that, leave `Play:` out for that chapter.
   Installing the toolchain is the first chapter's job, never hidden in a playground. A test
   framework chapter comes only after the project has its build tool, until then a "test" is a
   few `assert` or `if` checks in the same file. For a framework (Rails, Django, Spring...),
   the exercise may be a throwaway route, controller or view inside the project's own app, since
   its toolchain is not a new environment. Name it `scratch_*`, add it to `.git/info/exclude`
   so it never gets committed, and delete it when the chapter closes. Theme on their `interests` when they gave some (otherwise neutral). The
   learner writes the project code themselves, applying what they practiced in the playground.
   You never write it (`cook` stays opt-in). A learner who finishes the roadmap has a working
   project and understands every line of it.
4. Save the draft to `.giga-sensei/ROADMAP.md` with `status: draft` first, so the learner can open it.
   Warn first, in one line, both in chat and at the top of the question text: some foundations
   are needed to build this project, so the first chapters practice them before the project
   itself. Then settle it in one `AskUserQuestion` call, so removing and reordering need no
   follow-up questions:

   | Tab | Type | Options |
   |---|---|---|
   | Roadmap | select | **Approve** / **Add or change something** (they type it in Other) |
   | Drop (1 or 2 tabs) | multi-select | the chapters by number and title, 2 to 4 per tab (5 chapters: 3 + 2). The question says ticking none keeps all |
   | Order | select | **Keep this order** (Recommended) / **Foundations first, then project** ; to reorder they type numbers in Other, like `3,1,2` |

   The learner often sees only the question dialog, not your chat text before it. So the first
   question's text must hold the goal and the chapters as a numbered list, and its options carry
   the same list in `preview`, because the preview only shows on the focused option. Never
   rely on a message sent before the question. No ticks, order kept and **Approve** means set
   `status: approved`. Otherwise apply the changes, say in one line what a dropped `(required)`
   chapter or a new order would break, and show the revised list once for approval.

Write `.giga-sensei/ROADMAP.md`:

```markdown
---
status: approved
topic: Java
goal: build a small web server that stores items
---

current: chapter 1

- [ ] 1. Foundation, the language through a CLI (required): Play: a loot counter (input, values, loops)
- [ ] 2. Foundation, objects are references (required): Play: two names, one backpack
- [ ] 3. Foundation, checking your code (required): Play: assert checks on the loot counter
- [ ] 4. Project, first route (required): Adds: a server that answers /health (HTTP basics)
- [ ] 5. Project, store things (required): Adds: save and list items

## References
- <source>
```

`/giga-sensei:no-cap` adds a `Core:` (what to remember) and `Saw:` (understood quickly,
needed more practice...) line under a chapter when it closes. `/giga-sensei:quiz` reads them.

## 5. Write the profile

`.giga-sensei/config.json`, keeping any other keys already there:

```json
{
  "language": "...",
  "background": "...",
  "level": "beginner",
  "learn": "mix",
  "interests": ["games", "music"],
  "yap": "normal",
  "strict": false
}
```

`interests` is a list of free words (can be empty). `level` is `beginner`, `some` or `comfortable`. `learn` is `result-first`, `code-first`, `explain-first` or
`mix`. `strict` stays as it is if already set, otherwise `false`. Optional keys they can add by
hand: `allowPaths` and `extraProtectedExtensions` (see strict mode in the README).

Make sure `.giga-sensei/` is in `.gitignore` (create it if needed, no duplicate line).

## 6. Finish in at most 3 lines, then start

- One-time tip: `/output-style` then `giga-sensei:tutor`.
- Only if yap is `minimal`: some helpful details will be left out.
- Only if strict is on: check `node --version`.

Do not list the commands. Then run the `no-cap` skill right away for chapter 1, without asking
the learner to type anything.
