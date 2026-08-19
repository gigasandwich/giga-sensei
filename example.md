# Example: learning Python from scratch

A made-up session showing the intended flow. Commands are prefixed with `/giga-sensei:` in real use. Lines starting with **You:** are you, **AI:** is the agent.

The path: `lock-in` → `no-cap` → `grind` → `roast` → `quiz`. `cook`, `brainrot` and `yap` work any time.

---

## 1. `/lock-in`: say what you wanna learn

Most questions are selects. Pick an option with the arrow keys, or choose the last one, **Other**, and type your own answer. One question per screen.

```
? What do you wanna learn?
  > A programming language
    Understand the code in this repo
    Other: write it yourself
```
You pick **A programming language**. With so many languages, there is no select for the next one, just a free text prompt:

**AI:** Which language? (type any, e.g. Python, Go, Rust, C...)

**You:** Python, to build a small CLI that tracks my expenses.

```
? Which sounds most like you?
    I have never written code
  > I know another language (Java, JS...)
    I can write small Python scripts but get lost in bigger ones
    Other: tell me what you've done
```

```
? How do you like to learn?
    Code first, then explain
    Explanation first, then code
  > A mix
    Other: tell me how you like to learn
```

```
? When there's code to write, who writes it by default?
    Me. AI only hints and explains          (hands-off)
  > Ask me each time
    AI cooks, after I explain the idea first
    Other: tell me what you want
```

```
? Goal, in one sentence: "Build an expense-tracking CLI in Python that saves to a file."
  > Yes, that's it
    Close, but let me reword it
    Other: write the goal yourself
```

Then the roadmap, saved to `.learn/ROADMAP.md`:

```
? Roadmap: approve it, or change it?
  > Approve
    Remove a chapter
    Add something
    Other: tell me what to change
```

- [ ] 1. Values and types (required): read input, do arithmetic, print
- [ ] 2. Control flow (required): decide and repeat
- [ ] 3. Lists and dicts (required): hold many expenses
- [ ] 4. Functions (required): split the program into pieces
- [ ] 5. Files and JSON (required): save and load
- [ ] 6. Classes (optional): model an `Expense`
- [ ] 7. Build: the CLI (required): put it together

Optional chapters get their own select when you reach them: `Do it`, `Skip for now`, `Other`.

Next session, you see `lock-in: "expense CLI", chapter 1/7` at the start. Nothing to re-explain.

---

## 2. `/no-cap`: learn it (chapter 3, lists and dicts)

**AI:** Chapter 3 goal: hold many expenses. Why you need it: one variable per expense doesn't scale.

Remember these 2 things: a **list** is ordered, a **dict** looks things up by key.

You know `ArrayList` and `HashMap` from Java. Same idea, no type declarations:

```python
prices = [3.5, 2.0, 4.25]      # list: ordered
prices.append(1.0)             # grows, like ArrayList.add
totals = {"food": 3.5}         # dict: key -> value
totals["food"] += 2.0          # update by key
```

Trace: `totals["food"]` is `3.5`, then `+ 2.0` gives `5.5`, which is stored back.

The place it differs from Java: a missing key raises `KeyError` instead of returning `null`.

Quick one before we move on: what do you expect `totals["rent"]` to do?

*(A visual with the same list/dict picture is saved with `/brainrot` in `.learn/visuals/`.)*

---

## 3. `/grind`: tasks for you

```markdown
- [ ] Sum a list of expenses and print the total
  - done when: `[3.5, 2.0, 4.25]` prints `9.75`
  - concept: loops, accumulators
  - hint: what starts at zero and grows?
- [ ] Group expenses by category and print each category's total
  - done when: `food` and `rent` print separately
  - concept: dicts as counters
```

You type the solutions. Stuck? Ask for a hint. Each ask gets a deeper hint, never the answer first.

---

## 4. `/roast`: check your attempt

```python
total = 0
for p in prices:
    total = total + p
print(total)
```

**AI:**
> `main.py:2`: **works, but verbose.** Python has a built-in for this. **Your turn:** what built-in takes a list of numbers and returns their sum?
>
> **Done well:** you started the accumulator at `0`, which is easy to get wrong.

It never rewrites your code, it only points.

---

## 5. `/cook`: when AI is the right tool

Chapter 5 asks for JSON saving. You say: *"/cook the JSON save/load."*

**AI:** Before I write it, the idea: `json.dump` turns a dict into text and writes it to a file. What happens to a Python dict when it's saved?

```
? Where are you with this?
  > Let me explain it in my own words
    Let me write pseudocode
    Let me predict the output of a small example
    No idea, teach me
    Just do it (I'll skip the gate)
    Other: write your answer
```

You pick **No idea, teach me**.

**AI:** Only the missing piece: JSON is text, so `dump` turns the dict into text and writes it. `load` reads the text and rebuilds the dict. One catch: keys always come back as strings.

```
? Say it back: what does load give you for {1: "a"}?
    {1: "a"}
  > {"1": "a"}
    An error
    Other: write your answer
```

You pick the second one. Correct, and the AI writes the code now, with a comment on each block.

If you'd picked **Just do it** at the gate, it would have written it anyway and logged the chunk as `ai-written · understood: no`.

---

## 6. `/quiz`: lock it in, now or a week later

A week later, open the project and run `/quiz`.

**AI:** From your roadmap and ownership notes, I'll start with what you didn't own:
1. Saving `{1: "a"}` as JSON and loading it. What do you get back, and why?
2. What does `totals["rent"]` do if `rent` was never added?
3. Predict the output of this snippet. *(a short one using your own expense code)*

Misses go back onto `/grind` as new tasks, and the chunk stays `partly` until you get a fresh question right.

---

## Any time

- `/yap minimal` for short replies (say "more" to expand one point).
- `/brainrot` for a short visual of what was just explained.
- Strict mode (`"strict": true` or `ai: off`) if you want the hook to block source edits too.
