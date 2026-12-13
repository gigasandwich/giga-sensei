---
name: play
description: "[any time] Test your idea or skill in a tiny playground exercise, to see if you really get it."
argument-hint: "[idea to test, or leave empty for the current chapter's Play:]"
---

# Play: test it for real

Reading and answering questions can feel like understanding. Running something shows if it is.
The learner writes the code. You never write it for them.

Read `.giga-sensei/config.json` (`language`, `level`, `interests`, `yap`) and
`.giga-sensei/ROADMAP.md`. Subject: `$ARGUMENTS`, or the `Play:` line of the chapter at `current`.

## Steps

1. **Hypothesis first.** Give a tiny exercise (one file, one command the language already
   allows, no new environment or framework). Theme it on `interests` if they gave some. When it fits, make it a "break it on purpose"
   exercise: they change or break something and see the result, which sticks better than a lecture. Before
   they run anything, ask them to predict the result in one sentence ("what will it print, and why?").
2. **They write and run it** in `.giga-sensei/playground/<short-name>.<ext>`, away from the project. Do
   not touch their file. If they are stuck, give a hint, never the solution.
3. **Compare.** Ask what they saw against what they predicted. If it matches, push once: change
   one thing and ask what happens now. If it does not, ask them to explain the gap before you
   do, then fill in what is missing in plain words.
4. **Record.** Add or update `Saw:` under the chapter in `.giga-sensei/ROADMAP.md` (for example
   `Saw: predicted right, got it` or `Saw: guessed a copy, it is a reference, review it`). A miss
   is worth a `/giga-sensei:quiz` question later.

If the idea cannot be tried in one file with one command, say so in one line and use
`/giga-sensei:quiz` instead.
