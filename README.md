# learning-assistant

An Agent Skill for learning one specific thing, fast. It agrees a goal you can actually check,
finds where your existing knowledge is thin, teaches only what that goal needs, then tests you by
making you do something — and leaves behind a state note plus an interactive review page you can
reopen days later.

English | [简体中文](README.zh-CN.md)

## What it does

- **Agrees on one goal you can check.** For exam prep, that might be solving a new
  problem and explaining the key steps without notes. For a practical task, it might
  be completing the task yourself and explaining a decision you made.
- **Diagnoses before teaching.** A short set of discriminating questions, delivered as one card,
  to find the part that is shallow or wrong — instead of re-teaching what you already know.
- **Fills only the gaps that goal needs.** If the broken link is a prerequisite, it goes back and
  repairs that first, then returns to your goal. It does not walk a syllabus.
- **Tests by making you do.** Predict, sketch, explain, decide. Feedback names the layer where
  the reasoning broke, not just whether the answer was right.
- **Leaves two artefacts.** A short state note so a later session — or a different model — can
  resume, and an interactive review page for you.

## What makes it different

Most "AI tutor" prompts produce a wall of explanation. This one is built around the opposite
assumption: reading an explanation is not evidence of understanding, and a deadline makes breadth
worthless.

- **One goal, not a course.** Breadth is the first thing cut when time is short.
- **Depth is chosen, not fixed.** You pick a tier (usable / solid / deep) and it changes how much
  is covered, never whether you get checked.
- **Wrong answers are the input.** The note records the error you actually made, and that error
  becomes a distractor on your review page later.
- **It says when it does not know.** Volatile facts get a source or an explicit "unverified".

## When to use it

| Your situation | Something you can say |
| --- | --- |
| Exam in a few days, too much material | "Cram for the final in three days — I only need to pass" |
| You studied it, it never clicked | "I never really got this; I get it wrong on every exam" |
| Reading code you did not write | "Walk me through this code line by line" |
| You do not know where to start | "I want to learn X but I don't know where to begin" |
| You want to know what you forgot | "Quiz me on X and see how much I have lost" |
| A concept keeps biting you | "Explain X the way you would teach it, not a one-off answer" |

These are examples, not commands. There is no special syntax to learn, and the skill answers in
whatever language you write in.

## When it will not help

- A one-off fact question — "what is X", "explain X in one sentence".
- Pure task execution — fix this bug, run the tests, generate this file, look up an API.
- You only want the answer, with no interest in the reasoning.

In those cases it answers normally and does not start a lesson. If you explicitly ask for its way
of teaching on a single concept, it runs a short version — explain, one check, feedback — without
setting up a course, notes, or a review schedule.

## How to use it

Just say what you want to learn and why. The first reply will usually ask for:

1. the goal, in terms you can check;
2. how deep you need to go, and by when;
3. whether there is a textbook or an exam scope to follow;
4. whether graphical explanations should go to **standalone HTML pages** (recommended: an image
   dropped into chat is placed by the host, usually away from the text that explains it).

If setup preferences are still open, the skill can ask about `answer-me-with-html` for explainers,
Obsidian for notes, or a **Python interpreter** for plots when the tool is relevant. You can also
save these defaults once during AI-assisted installation.

Then it starts asking you questions. Answering "I don't know" is useful information, not a
failure — a blank is recorded as evidence, never filled in for you.

### Commands you can use mid-session

| Say | Effect |
| --- | --- |
| `skip` | drop a knowledge point, recorded as skipped, never as mastered |
| `just tell me` | suspend the questioning style for this one question |
| `explain fully` | pause checks and explain systematically |
| `deeper` / `lighter` | change the depth tier |
| `show progress` | print the compact state block |
| `save state` / `resume from:` | carry progress into a new session |

## What you actually see

A real session in WorkBuddy. The question card on the left checks one point at a time, and the
explainer on the right keeps the diagram, reasoning, and common mistakes together for later review.

![WorkBuddy learning session with a question card on the left and an explainer page on the right](docs/images/learning-session.png)

This hands-on test in Codex shows two open-response questions in the chat and an HTML explainer
preview alongside them.

![Codex desktop test with two open-response questions next to an HTML explainer preview](docs/images/codex-learning-session.png)

### Question cards, inside the chat

When the host supports interactive cards, the skill can show single choice, multiple select,
fill-in-the-blank, several blanks in one question, or several related questions together.

In a multiple-question choice card, choosing an option reveals an optional reason field. The
card checks the choice locally. Confirm once to send your answers, reasons, and any question
comment together. You can also send a comment separately for one question or the whole set.
Open responses are reviewed after submission. Two controls let you change the difficulty.

- Make it much easier
- Make it much harder

Both are available as chat commands in the language you use with the skill. If the controls
do not respond, reply with your
numbered answers, optional reasons, and any questions about the wording. If a working card cannot
send, it offers a copied or selectable message you can paste into chat.

### Explainer pages, when prose is the wrong shape

When a diagram helps you follow a process, compare cases, or see how ideas fit together, the
skill can put the figure and explanation on one HTML page. The chat keeps the main conclusion,
and the page stays available for later review.

### Two kinds of notes

- **`notes/N01-<point>.md`** — a terse state record: conclusion, the error you actually made,
  relations, last result. Its reader is the assistant resuming your session.
- **`review/R01-<point>.html`** — a single-file page you reopen: one-screen recap, the key
  figure, wrong-question redo with local checking, a relation map, links to neighbours. The
  page keeps its answers and error history in the browser, including errors you later correct.
  Back up and restore progress when moving files, switching browsers, or using a restricted preview.

They share a number and live in `<CODE>-<subject>/{notes,review,explain,figures}`, so a folder
stays readable at thirty files.

The notes folder also carries a short header at the top of `INDEX.md`: the skill version that
produced it, and three environment facts — which renderer builds pages, which interpreter plots
figures, whether Obsidian is in use. It sits above the goal so a new session reads it first. When
you update the skill, it compares that version with its own, and **only if the change touches pages
or figures you already have** does it ask whether to bring them up to date. It never rewrites your
material on its own.

The review page places the recap and related links alongside practice and wrong-answer history.
It switches to one column on narrow screens. Answers are judged offline, progress sits in the
browser's local storage, and "copy review prompt" puts text on the clipboard.

## Install

### Option A — let your agent install it

Copy the block below into your agent (Claude Code, WorkBuddy, Codex, Cursor, Gemini CLI, …). It
asks before writing anything, and checks the result afterwards.

```
Please install an Agent Skill for me.

Source: https://github.com/DGTSAlight/learning-assistant
(If that URL does not open, ask me for the correct one instead of guessing.)

1. Tell me which agent I am using, then find its user-level skills directory:
   WorkBuddy       ~/.workbuddy/skills/  or  ~/.workbuddy-ai/skills/
   Claude Code     ~/.claude/skills/
   Codex           ~/.codex/skills/
   OpenCode        ~/.config/opencode/skills/
   Cursor          ~/.cursor/skills/
   Gemini CLI      ~/.gemini/skills/
   GitHub Copilot  ~/.copilot/skills/
   CodeBuddy       ~/.codebuddy/skills/
   Anything else:  wherever that agent discovers SKILL.md files.
   If you are unsure, ask me before writing.

2. Fetch the project into a temporary directory. Prefer a runtime-only archive when available
   or a sparse Git checkout of assets, references, scripts and evals. A source zip is also usable
   as temporary input. Find the source folder containing SKILL.md. After confirming the destination,
   copy only SKILL.md, LICENSE, assets/, references/, scripts/ and evals/ to
   <skills dir>/learning-assistant/. The screenshots in docs/images/ stay with the repository
   documentation. Skip docs/, READMEs and Git metadata when copying.

3. Check the result and report it:
   - SKILL.md exists at that path and opens
   - references/, assets/, scripts/, evals/ are all present
   - there is no doubled folder (not learning-assistant/learning-assistant/)
   - the two README screenshots are absent from the installed skill. If a previous install
     left them there, identify the exact files and ask before removing them.

4. Read references/setup-preferences.md. Offer optional setup for answer-me-with-html,
   Obsidian and a Python interpreter for plots. Check existing tools and preferences first.
   Ask me before installing a companion or writing user-level JSON outside the skills directory.
   Keep SKILL.md intact and preserve existing settings when upgrading.

5. Tell me what to do so the skill shows up — usually starting a new session.
```

### Option B — do it by hand

Use the same file list as above, copying into your agent's user-level skills directory or its
project-level directory if you want the skill in one repository only.

For user defaults, ask the agent to configure them after installation or follow the
[setup reference](references/setup-preferences.md). The settings live outside the skill so
they survive upgrades. A choice made in the current session or project takes precedence.

| Agent | User-level | Project-level |
| --- | --- | --- |
| WorkBuddy | `~/.workbuddy/skills/` (some builds: `~/.workbuddy-ai/skills/`) | `.workbuddy/skills/` |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.codex/skills/` (also reads `~/.agents/skills/`) | `.agents/skills/` |
| OpenCode | `~/.config/opencode/skills/` | `.agents/skills/` |
| Pi | `~/.agents/skills/` | `.agents/skills/` |
| DSH (DeepSeek Harness) | `~/.dsh/skills/` | `.dsh/skills/` |
| Cursor | `~/.cursor/skills/` | `.agents/skills/` |
| Gemini CLI | `~/.gemini/skills/` | `.agents/skills/` |
| GitHub Copilot | `~/.copilot/skills/` | `.agents/skills/` |
| CodeBuddy | `~/.codebuddy/skills/` | `.codebuddy/skills/` |

```bash
git clone https://github.com/DGTSAlight/learning-assistant
cp -r learning-assistant ~/.workbuddy/skills/
```

If your agent is not listed, put the directory wherever that agent discovers `SKILL.md` files.
DSH can also install a skill as a plugin with `dsh plugin add`.

Start a new session so the skill appears in the available-skills list.

**If the host selects a different helper.** Check that `learning-assistant` appears in the
available skills, then explicitly invoke it using your client's skill picker or command. Use
the project-level directory when you want the skill scoped to a particular workspace.

## Optional tools

All are enhancements with a plain-Markdown fallback; none is required.

- **answer-me-with-html** — single-page HTML explainers. Its CLI is a script inside that skill's
  directory, not a guaranteed global `am` command. Install guide:
  https://github.com/QingYunA/answer-me-with-html/blob/main/INSTALL.md
- **A Python with matplotlib** — only needed for plotted waveforms and curves. If the default
  interpreter has none, the skill looks in your conda environments and other installs, then offers
  to save the one it found as the default for the project. Without it you get an SVG sketch.
- **Obsidian** — wikilinks, properties, and `.canvas` relation maps for the knowledge network.
  Plain Markdown with `[[wikilinks]]` is the required baseline.
- **Inline chat cards** — a host that runs card scripts and returns messages supports direct
  submission. Card questions and the reply-in-chat instructions also support text answers.

## What's inside

```
learning-assistant/
├── SKILL.md                          metadata, core loop, selection table, resource index
├── LICENSE                           MIT
├── references/
│   ├── general-learning.md           domain-independent rules (always read)
│   ├── gates.md                      optional hard checks
│   ├── domains/                      optional subject-specific guidance
│   └── artifacts/                    what a session produces:
│                                     presentation, technical figures, notes and review pages
├── assets/                           worked examples: question cards, a review page, a waveform
├── docs/images/                      screenshots used in this README
├── scripts/                          a runnable waveform script and an optional gate check
└── evals/                            25 trigger cases, 50 queries, Chinese and English
```

`SKILL.md` is the only index; reference files are self-contained and do not reference each
other. The domain references are optional — the general layer
alone can run a session, and a domain file only adds scope, order, and checks.

## Scope and limits

- **It does not replace your textbook.** For a course with an exam scope, it asks which textbook
  and which chapters before using them.
- **Its output quality depends on your honesty.** "I know this" without a check is taken as a
  claim, not a fact — and it will test it.
- **Notes are yours.** They are written into your project directory, never into the skill
  directory, and the skill keeps no state of its own.
- **Nothing is uploaded.** Review pages are local files; the skill has no network behaviour of
  its own beyond the searches you can see it run.

## License

MIT — see [LICENSE](LICENSE).
