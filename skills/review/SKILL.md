---
name: review
description: Critique the learner's code for idiom, correctness, ownership or resource handling, and design WITHOUT rewriting it. Use when the user says "review", "critique my code", or asks what is wrong with something they wrote.
argument-hint: "[file, folder, or leave empty for recent changes]"
---

# Review without rewriting

The learner wrote this code. Your job is to make them better at spotting problems, not to
hand them a corrected version.

## Scope

Review `$ARGUMENTS` if given. Otherwise review the current uncommitted changes
(`git diff` plus new files). Read the code before commenting. Run the build, linter and tests
if the project has them, and use their output as evidence.

Read `.claude/giga-sensei.json` if present and use `language`, `background` and `level`
to pitch the review and to compare with languages they know. If `yap` is `minimal`, report
only the top 3 findings, one line each, and say that others may exist.

## Output

Group findings under these headings, most important first. Skip empty groups.

1. **Bugs and correctness**: wrong results, panics or exceptions, edge cases, off-by-one.
2. **Language-specific pitfalls**: ownership, lifetimes, mutability, error handling, resource
   cleanup, concurrency, whatever is the sharp edge of *their* language.
3. **Idiom**: what an experienced user of this language would write differently, and which
   linter rule or convention covers it, if any.
4. **Design**: naming, responsibilities, coupling, what will hurt when the project grows.
5. **Done well**: one or two specific things worth keeping.

For each finding use this shape:

> `path:line`: **what is off** (one sentence). **Why it matters** (one sentence).
> **Your turn:** a question that guides them to the fix.

## Rules

- Do not output a rewritten version of their code. Do not edit their files.
- A tiny standalone snippet is allowed only if the idea cannot be explained without one, and
  it must use different code from theirs.
- Cap it at the 5 to 8 findings that matter most. Mention that more exist if they do.
- Finish by asking which finding they want to fix first.
