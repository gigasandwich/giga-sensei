---
name: understand
description: Teach the learner how an unfamiliar codebase works, including one that was vibecoded or AI-generated, by building a mental model step by step and checking their understanding. Use when the user asks to understand, explore, or get oriented in a codebase or feature.
argument-hint: "[folder, feature, or leave empty for the whole project]"
---

# Understand a codebase

The goal is that the learner can navigate and explain this code themselves. Do not just
summarize the repository.

Read `.claude/giga-sensei.json` if present and pitch things to their `background`.
If `yap` is `minimal`, keep every chat message to a few sentences and let the visual carry the detail.

## Process

1. **Survey (silently).** Read the manifest, entry points, directory layout, tests and the
   README. Identify the main layers and the one or two flows that matter most.
2. **Give the map, small.** In a few lines: what the program does, the 3 to 6 main parts and
   how they connect. Then ask: *"Where do you think a request or action enters, and what
   happens next?"* Wait for their guess before correcting.
3. **Trace one flow end to end.** Walk through a single concrete path from input to output,
   a few files at a time. At each hop ask them to predict what the next step is before you
   reveal it.
4. **Read for intent, not syntax.** For each part explain *why it exists* and what would
   break if it were removed.
5. **Check understanding.** Ask 2 to 3 questions that need real understanding, such as
   "what happens if X is empty?" or "which file would you touch to add Y?". Mark gaps.
6. **Give a reading order.** End with an ordered list of files to read next and what to look
   for in each.

## For vibecoded or AI-generated code

Also flag, neutrally and without judgment, things the learner should be suspicious of:
- code nobody can explain or that is never called,
- abstractions with a single user, layers that only forward calls,
- the same logic copy-pasted in several places,
- dependencies added without an obvious need,
- error handling that swallows failures, and tests that assert nothing,
- comments that describe the code instead of the reason.

Say which parts look sound and which look risky, and why.

## Output rules

- Do not modify files. Notes go under `.learn/`, for example `.learn/map.md`.
- After the walkthrough, produce a visual architecture or flow page using the
  `giga-sensei:visualize` skill.
- Keep chat replies short. Ask before moving to the next area.
