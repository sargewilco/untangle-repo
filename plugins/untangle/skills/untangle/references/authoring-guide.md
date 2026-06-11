# Untangle — authoring guide

Depth reference for building an Untangle explainer. SKILL.md routes here once the
task is confirmed. Read this fully before writing the HTML.

## What the format is

A single self-contained HTML page that explains one hard idea as a **threaded
discussion** between a few named voices. A curious "ELI5" voice keeps pulling the
experts back down to plain language; collapsible branches let a reader skim the
spine and expand only what they want; inline SVG diagrams and an optional live
simulator carry the parts that prose handles badly. The artifact is the canonical
example: `examples/bayesian-candy.html`.

It shines for: a counter-intuitive result, a concept students reliably trip on, a
cluster of terms that look like rivals but aren't, or anything with a process /
parameter / updating quantity worth playing with. It is overkill for a simple
definition or a how-to — if a paragraph answers it, write the paragraph.

## Inputs

- **A URL**: fetch and read it, then build the explainer from its actual content.
- **Pasted text**: use it directly as the source.
- **A bare topic** ("explain Simpson's paradox as an Untangle thread"): you supply
  the content from knowledge; pick one concrete running example and commit to it.

Always identify ONE concrete running example and thread it through every voice —
the candy bags, a specific dataset, one worked scenario. Abstraction with a single
sticky example beats five shallow ones.

## Method (do this in order)

1. **Find the real confusion.** Not "explain X" but "what makes X feel wrong or
   slippery the first time?" That tension becomes the topic `<h1>` (phrase it as
   the question a stuck learner would actually type) and the thing the thread
   resolves. In the example: "why not just predict from the single best
   hypothesis?"
2. **Design the learning arc**, then assign each beat to a voice:
   - *Frame* — Guide lays out the concrete setup and the one hidden idea.
   - *Naive question* — Curious asks what the jargon skips ("what's a prior?").
   - *Intuition* — an everyday analogy before any formula (advisors, not Σ).
   - *Precise pass* — Specialist does it properly, with numbers/a diagram.
   - *The complication / shortcut* — the tradeoff, the cheaper method, the caveat.
   - *Synthesis* — Learner states the "oh, it's all one thing" in plain words.
3. **Cast the voices** (see roles below). 4–6 messages of real content plus their
   replies is plenty. More voices ≠ better; each must earn its place.
4. **Write the dialogue.** Short turns. Let Curious interrupt whenever a sentence
   would lose a newcomer. Each substantive turn ends on, or contains, exactly one
   `<span class="key">…</span>` — the single phrase to remember.
5. **Place diagrams and (maybe) a simulator** where prose is weakest.
6. **Assemble** into one self-contained file and sanity-check (below).

## The four roles

Set `data-role` on each `<article class="msg">`; it colours the avatar and badge.

- **guide** — the host/teacher. Frames the problem, gives intuitions and analogies,
  stitches between experts, delivers the closing synthesis. Warm, plain.
- **specialist** — domain expert(s). Goes deep: numbers, the precise statement, the
  diagram, the honest tradeoff. Label the badge with the sub-topic
  ("Specialist · stats", "Specialist · info theory"). Use 1–2 distinct specialists
  if the topic has distinct angles.
- **curious** — the ELI5 engine, and the most important voice. Asks the naive
  question the experts would skip, says "wait, so…?", admits being lost. Every time
  Curious speaks, an expert must answer in genuinely plain language. This is what
  keeps the thread from collapsing into a lecture.
- **learner** — the reader's stand-in who's a step ahead of Curious. Voices the
  half-formed guess ("so MAP is just lazy Bayesian?") and, near the end, the
  breakthrough that ties it together.

Give voices ordinary first names and consistent two-letter avatar initials. Keep
the register conversational; no trolling, no snark, no fake usernames-as-jokes.

## Diagrams

Inline SVG only (keep the file self-contained — no external images or libraries).
Use the theme variables so diagrams work in both modes: `var(--ink)` and
`var(--ink-soft)` for text/lines, `var(--line-2)` for rules. Intrinsic data colours
(a red for one category, green for another) can be hardcoded. Wrap in
`<figure><svg role="img" aria-label="…">…</svg><figcaption>…</figcaption></figure>`.
Good uses: a labelled setup, a before/after or step sequence, a small comparison
table (`table.mini`), a relationship/ladder diagram. Skip decorative charts.

## The optional live simulator

Add a "Try it" card (`<div class="tryit">`) **only when the concept has something to
operate**: a tunable parameter, a steppable process, an updating belief/distribution,
a rule you can watch fire. If there's nothing to turn or step, don't force one.

Pattern (see `examples/candy-sim.js` for the full implementation):
- Put controls (`<select>`, buttons `.primary` for the main action) in `.controls`.
- Show state as animated `.bars` (rows of label + `.track` > `.fill` + `.pct`) and/or
  a `.readout` grid of `.stat` blocks.
- Make the card prove the thread's point. The candy sim exists to show two readouts
  *disagreeing*: the humble Bayesian prediction vs the overconfident MAP one. Find
  the analogous "watch these two numbers diverge" moment for your topic.
- Write the driver as a self-contained IIFE that bails if its root id is absent, and
  inline it in its own `<script>` **before** the core `untangle.js` script.

Keep it dependency-free: plain DOM and CSS transitions, no chart libraries, no
`localStorage`. Adapt the bars/readout structure; don't hardcode candy specifics.

## Assembly

1. Start from `assets/template.html` (it already inlines `untangle.css` and
   `untangle.js` and documents the markup contract in comments).
2. Replace the topic block and fill `.thread` with your messages.
3. If you built a simulator, paste its markup into the relevant `.msg-body` and
   inline its `<script>` just before the core script tag.
4. Output ONE self-contained `.html` file to `/mnt/user-data/outputs/`, then present
   it. No external dependencies, so it opens offline and can be embedded or hosted
   anywhere.

## Quality bar / common failures

- **Lecture-in-disguise**: if Curious goes quiet for three long expert turns, you've
  lost the format. Break expert walls with a naive question.
- **Too many `key` highlights**: at most one per turn, ideally one per few turns. If
  everything is highlighted, nothing is.
- **Personas with no function**: cut any voice that isn't carrying a beat of the arc.
- **Notation dumped raw**: always precede a formula with the plain-language version.
- **Diagram for diagram's sake**: every figure must show something prose can't.
- **Broken collapse**: every `.msg` needs the `.spine > .line`, a `.chev`, and (for
  parents) a `.replies` container — that's what the core script toggles.
- Verify before finishing: simulator element ids match the driver script; `<article>`
  tags balance; exactly one `#themeBtn`.
