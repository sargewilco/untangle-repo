# Untangle

**Hard ideas, talked through.** Untangle is a Claude skill that turns a hard
concept, an article, or pasted source text into a single self-contained HTML page
that explains the idea as a **threaded, collapsible discussion** between named
voices — a teaching Guide, domain Specialists, a plain-language "Curious/ELI5"
asker, and a Learner who voices the breakthrough — with inline SVG diagrams and an
optional live interactive simulator.

It's built for educational use: drop in a link or some content and get back a
teaching artifact you can host, embed, or hand to a student. Outputs have no
external dependencies, so they open offline and live anywhere.

See `plugins/untangle/skills/untangle/examples/bayesian-candy.html` for a complete
worked example (with a working simulator).

## Repository layout

```
.
├── .claude-plugin/
│   └── marketplace.json            # marketplace catalog (enables /plugin marketplace add)
├── plugins/
│   └── untangle/
│       ├── .claude-plugin/
│       │   └── plugin.json          # plugin manifest
│       └── skills/
│           └── untangle/            # the skill itself
│               ├── SKILL.md
│               ├── assets/          # untangle.css, untangle.js, template.html
│               ├── examples/        # bayesian-candy.html, candy-sim.js
│               └── references/      # authoring-guide.md
├── dist/
│   └── untangle.skill               # zip for uploading to claude.ai
├── LICENSE
└── README.md
```

## Install

Skills uploaded to one Claude surface are **not** automatically available on the
others, so install on whichever you use.

### Claude Code (recommended for teams / technical users)

Register this repo as a plugin marketplace, then install the plugin. Replace
`REPLACE_ME/untangle-explainer` with your GitHub `owner/repo`:

```
/plugin marketplace add REPLACE_ME/untangle-explainer
/plugin install untangle@untangle-skills
```

Claude loads the skill automatically when a request fits it. Relative `source`
paths in `marketplace.json` only resolve when the marketplace is added **via Git**
(GitHub/GitLab/git URL), so push to a repo rather than distributing the raw JSON.

Alternatively, skip the marketplace entirely and drop the skill folder straight
into a skills directory — copy `plugins/untangle/skills/untangle/` to
`~/.claude/skills/untangle/` (personal, every project) or
`<project>/.claude/skills/untangle/` (shared via version control).

### Claude.ai (Pro / Max / Team / Enterprise, code execution enabled)

1. Download `dist/untangle.skill` (it's a zip; rename to `.zip` if your browser
   balks).
2. In Claude.ai go to **Settings → Features** and upload it as a custom skill.

Custom skills on claude.ai are per-user — each person uploads their own copy;
there's no org-wide push, even on Team/Enterprise.

### Claude API / Agent SDK

Upload the skill via the Skills API (see the Anthropic API docs, "Agent Skills").
Remember a claude.ai upload and an API upload are separate.

## Usage

Once installed, just ask — Claude triggers the skill on its own. Examples:

- "Untangle this article for me: `<url>`"
- "Explain the bias–variance tradeoff as an Untangle thread."
- "Turn this passage into a threaded ELI5 explainer." *(paste the text)*

Claude builds the discussion, decides where a diagram or live simulator helps, and
outputs one self-contained `.html` file.

## What's inside the skill

- **`SKILL.md`** — triggering description + workflow.
- **`references/authoring-guide.md`** — the craft: finding the real confusion,
  designing the learning arc, casting the four voices (the Curious/ELI5 voice is
  the engine), diagram rules, and the live-simulator pattern.
- **`assets/template.html`** — self-contained skeleton with the per-message markup
  contract documented inline; inlines `untangle.css` and `untangle.js`.
- **`examples/`** — the Bayesian-candy reference thread and its simulator driver.

## Customizing

The look is driven by CSS variables at the top of `assets/untangle.css` (colors,
the four role hues, the highlighter accent, fonts). Edit those to re-skin. To add
a voice, give it a `data-role` and a matching `--c-<role>` variable. Web fonts can
be swapped in if you don't need strict offline portability.

## A note on trust

Skills can let Claude run code, so install only from sources you trust. This skill
ships **no executable scripts** — just instructions and template assets (CSS / JS /
HTML that end up in the *output*, not run during skill use) — so it's on the
low-risk end, but recipients will still see the platform's general code-execution
notice. Tell people where it came from.

## License

MIT — see [LICENSE](LICENSE).
