---
name: visualize
description: Produce a short, visual, self-contained HTML page that explains a concept, data flow, architecture or error so it is faster to understand than text. Used automatically after non-trivial explanations in tutor mode, and on request via /giga-sensei:visualize.
argument-hint: "[what to visualize, or leave empty for the last explanation]"
---

# Visual explainer

Make the idea obvious at a glance. Minimum words, maximum clarity. The page replaces the
long text answer, it does not repeat it.

Subject: `$ARGUMENTS`, or the explanation you just gave if empty.

## Spec

- **One file**, fully self-contained: inline CSS, inline SVG or CSS shapes, inline JS only if
  it truly helps (for example stepping through a flow). No external fonts, scripts, images or
  network requests. It must work offline from `file://`.
- **Save to** `.learn/visuals/<short-kebab-slug>.html` in the project root. Create the
  folder. Do not overwrite an unrelated file, pick a new slug instead.
- **Structure:** a title, then one primary diagram, then at most 3 to 5 short callouts, then
  an optional "try it" box with one question or small exercise for the learner.
- **Diagram choice:** pick the one that fits the idea:
  - flow or pipeline: boxes and arrows left to right,
  - ownership, memory or state over time: a timeline or step-by-step panels,
  - structure or layers: stacked blocks or nested boxes,
  - comparison with a language they know: two columns side by side, same row = same idea,
  - error: show the failing line, the rule that was broken, then the shape of the fix.
- **Text budget:** labels of a few words. Callouts of one sentence. No paragraphs.
- **Design:** readable at a glance, high contrast, a system font stack, light and dark via
  `prefers-color-scheme`, works on a narrow phone screen as well as desktop. Use color to
  carry meaning (for example one color for "owner", another for "borrower"), not decoration.
- **Code in the visual** is allowed only as short excerpts of the learner's own code, or tiny
  standalone examples. Never a full solution to their task.
- **Accessible:** meaningful `<title>`, text labels in addition to color, and `alt` or
  `aria-label` on diagrams.

## After saving

Tell the learner the path in one line, for example `Visual: .learn/visuals/borrowing.html`.
Do not paste the HTML into chat. Do not open a browser unless asked.

If `.learn/` is not in the project's `.gitignore`, mention it once.
