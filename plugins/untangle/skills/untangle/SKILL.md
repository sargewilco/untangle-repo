---
name: untangle
description: >-
  Turn a hard concept, an article, or pasted source text into "Untangle" — a
  single self-contained HTML page that explains the idea as a threaded, collapsible
  discussion between named voices (a teaching Guide, domain Specialists, a plain-language
  "Curious/ELI5" asker, and a Learner who voices the breakthrough), with inline SVG
  diagrams and an optional live interactive simulator. Use this whenever the user wants
  an explainer, lesson, walkthrough, or teaching artifact in a forum/comment-thread or
  discussion style; whenever they ask to "explain X as a thread/discussion", break a
  concept down through multiple personas or an ELI5 back-and-forth, build an interactive
  educational page from an article or pasted passage, or make reusable teaching content
  from source material. Reach for this even when the user just says "make this
  explainable" or "turn this into something teachable" and an interactive threaded
  explainer would serve better than prose. Not for simple definitions or how-tos that a
  short answer resolves.
---

# Untangle

Build a threaded-discussion explainer: one hard idea, talked through by a few named
voices, as a single self-contained HTML file.

## When this fits

Best for counter-intuitive results, concepts students reliably trip on, clusters of
terms that look like rivals but aren't, or anything with a process/parameter worth
playing with. If a paragraph answers the question, write the paragraph instead.

## Workflow

1. **Get the source.** A URL → fetch and read it. Pasted text → use directly. A bare
   topic → supply the content yourself. Always pick ONE concrete running example and
   thread it through every voice.
2. **Read `references/authoring-guide.md` in full.** It holds the method (find the
   real confusion → design the learning arc → cast voices → write the dialogue →
   place diagrams/simulator), the four roles, the diagram rules, and the simulator
   pattern. Do not skip it — the craft of the format lives there.
3. **Start from `assets/template.html`.** It is a self-contained skeleton that already
   inlines the stylesheet and behaviour script and documents the per-message markup
   contract in comments. Canonical sources are `assets/untangle.css` and
   `assets/untangle.js` if you need to inspect them.
4. **Study `examples/bayesian-candy.html`** as the reference for tone, structure,
   diagrams, and the live simulator (`examples/candy-sim.js` is its driver).
5. **Write the explainer**, then **output one self-contained `.html` to
   `/mnt/user-data/outputs/`** and present it. No external dependencies — it must open
   offline and embed/host anywhere.

## Non-negotiables

- Single self-contained file: inline all CSS/JS, inline SVG, no external libraries,
  no `localStorage`.
- The **Curious** voice is the engine: whenever a sentence would lose a newcomer, it
  interrupts and an expert answers in plain language. A thread where Curious goes
  silent for several dense expert turns has failed.
- One `<span class="key">…</span>` highlight per turn at most — the single phrase to
  remember.
- Add the "Try it" simulator only when there's something to operate (a parameter to
  tune, a process to step, a distribution that updates); make it prove the thread's
  point. Otherwise omit it.
- Before finishing, verify: simulator element ids match its driver script, `<article>`
  tags balance, exactly one `#themeBtn`.

## Roles (set `data-role` on each `<article class="msg">`)

`guide` (host/teacher — frames, gives intuition, stitches, closes) ·
`specialist` (domain depth: numbers, precise statement, tradeoffs; label the sub-topic) ·
`curious` (the ELI5 asker) ·
`learner` (reader stand-in who voices the guess and the final "it's all one thing").
