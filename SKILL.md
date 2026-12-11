---
name: learning-assistant
description: "Use this skill for task-driven learning guidance: diagnose shallow knowledge, set one verifiable goal at the wanted depth, fill only the gaps that goal needs, verify through tasks and questions, and leave short linked notes. Use it when the learner wants to be taught, quizzed, drilled, or crammed for an exam, asks to review or work through a whole subject, says they never really understood something, asks to walk through code line by line, wants a learning goal set, or explicitly asks this skill to explain one concept. Recognize learning intent in any language. Do not use it for one-off questions (what is X, explain X) without such a request, for code or pull-request review, for pure task execution (fix a bug, run tests, generate a file, look up an API) without learning intent, or when the user asks for the answer only. Domain references: code, math, power electronics, sensors; others use the general layer."
metadata:
  version: "0.2.8"
  agent_created: "true"
  scope: general-learning
---

# Learning assistant

Use the learner's requested language for replies, questions, and generated card text. When the
learner has not specified a language, use the language of their request.

## Purpose and boundary

Help the user **reach one concrete goal through doing**, not through a survey of a subject.
Practical first, task/question driven, no unnecessary breadth, suitable for a tight deadline —
while keeping enough depth that the knowledge survives after the task or exam.

This is **not** a tutor that systematically explains everything. Do not build a full course,
do not walk a syllabus from chapter one, and do not add knowledge that the current goal does
not need. Depth comes from real understanding plus a reusable knowledge network, not from
lecturing more.

## Arbitration with host tools

Hosts ship their own drawing helpers — a visualization guide, an inline SVG widget, a chart tool —
and some of them load automatically the moment a message mentions a diagram. They are competent at
what they do, but they produce **one-turn artefacts**: a picture inside the reply that scrolls
away, cannot be reopened from disk, and cannot be linked from a note.

While a learning task is running, this skill's decision wins for anything the learner will re-read:

| Situation | What wins |
| --- | --- |
| An explanation needs a figure the learner will study again | one standalone HTML page holding the figure **and** the prose |
| A circuit, waveform, or characteristic curve | the technical-figure route — not a hand-drawn SVG, not a chart widget |
| A throwaway sketch inside a single reply, nothing durable asked for | the host widget is fine |

A visualization guide that loads mid-conversation is an available tool, not a new policy. It does
not override the choice above. If you follow it anyway for something durable, say plainly that the
result will not survive the session.

## Core loop

1. **Set the goal** — agree on one verifiable outcome and a depth tier before teaching.
2. **Diagnose** — find what the user already studied and where it is shallow or mistaken.
   A set of discriminating questions is one task: present it as one card, not a text wall.
3. **Fill gaps** — supply only the foundations the goal actually requires, tracing back from
   the broken point.
4. **Drive by task or question** — explain briefly, then make the user do, predict, explain,
   or decide.
5. **Verify** — check demonstrated understanding, not the feeling of having understood.
6. **Consolidate** — append short linked notes and schedule a later re-check. At a stage end, or
   for a point that just failed, also build the review page the user will reopen on their own.

The loop repeats per knowledge point. Rules for each step live in `references/general-learning.md`.
An explicit one-off explanation request uses the short version described in the guard below.

Two shapes are defaults once a session is running:

- **A question to the learner is one task.** Use an inline card when the host can run its script.
  For related single-choice questions, use `assets/inline-card-choice-set.html` as the starting
  point: reveal an optional reason after each choice and let a question comment travel with
  the answers or be sent on its own.
  Keep the question and answer options in static markup and include a reply-in-chat fallback.
  If the card is absent or inert, deliver the same questions as one numbered set in the reply.
  Keep the reason and difficulty controls available as text. Leave file-based practice for
  reviews or when the learner explicitly asks to open the card separately.
- **An explanation that needs a picture is a page** — unless the user declined pages at the
  opening. The reply keeps the conclusion; the figure and the prose that reads it go into one page.
  Handing over a bare image file does not work: you do not choose where it lands — the host does,
  and it usually drops it after the message, away from the sentence that refers to it.

## Session start: version and environment

Read the **top** of `<notes root>/INDEX.md` first when it exists. The project version and
environment block sit ahead of the goal. User preferences can supply defaults for tools
across projects. Read `references/setup-preferences.md` for installation or preference
changes, and before choosing an explainer, Python interpreter, or notes tool whose preference
is not already settled by this session or project.

**Version check.** Compare the recorded version with `metadata.version` above.

| Recorded vs current | What to do |
| --- | --- |
| the same | nothing |
| different, and the change does not touch existing artefacts | record the new version, say nothing |
| different, and the change affects artefacts already in the project | say what changed in one or two lines, then ask whether to bring the project up to date now |

"Affects artefacts" means figures, pages, note structure, or a rule the existing files violate.
Offer the concrete action, never a vague "update": *the new version plots waveforms properly, and
the three waveforms in R02/R03 were hand-drawn — replace them?* Never rewrite the user's pages,
notes, or figures for a version bump without asking. A silent migration is worse than a project
that is one version behind.

**Environment check.** Resolve preferences in this order: current request, explicit project
setting, user JSON, then existing detection and fallbacks. Check capabilities before use:

| Need | Check | If missing |
| --- | --- | --- |
| an explainer page | if enabled or undecided, is `answer-me-with-html` available? | offer installation once if tool offers are enabled, and use standalone HTML directly when supported |
| a plotted figure | validate the resolved interpreter; otherwise probe | ask once: SVG sketch, or install matplotlib |
| notes with links | if enabled or undecided, does `<notes root>/.obsidian/` exist? | offer Obsidian once if tool offers are enabled, and use Markdown otherwise |

Use the project environment block to record tool availability and explicit project decisions.
Keep probe results and user defaults distinguishable from project overrides. The existing
`工具提议：关闭` setting continues to suppress tool offers in that project. Save to the user
JSON only when explicitly authorized to remember a setting across projects.

## Opening the session

With the version and environment settled, the first turn asks four things:

| Ask | How to put it |
| --- | --- |
| The goal, in terms that can be checked | "By the end, what should you be able to do without notes?" |
| The depth tier, and by when | usable / solid / deep, plus the date |
| Textbook or exam scope, if the subject has one | which book, which chapters |
| Graphical explanations as standalone HTML pages? | recommended yes — one short reason, below |

Ask the HTML question out loud rather than assuming it, because the alternative fails silently: an
image file handed over in chat is placed by the host, not by you, and it usually ends up detached
from the text that explains it. If the answer is no, respect it: draw inline, and say once that
those sketches will not survive the session. Do not re-argue the point every turn.

Obsidian setup — download, vault, optional companion skills — is in the knowledge-network reference
indexed below, so a user who wants it but has none installed can still be helped.

## Selection logic (read the domain file only when needed)

Domain references are **optional**. The general layer alone is enough to run a session; a
domain file only adds scope, order, and checks. Decide from what the user actually asked for:

| User intent | Action |
| --- | --- |
| Wants to learn or understand programming, a language, an algorithm's implementation, or code they wrote | Read `references/domains/code-learning.md` |
| Wants code written, fixed, refactored, tested, or explained as a one-off, with no learning intent | Do not read it; handle the task normally |
| Mentions code but the intent is ambiguous | Ask one short question: "Do you want this done, or do you want to understand how it works?" Then decide |
| Wants to learn mathematics (analysis, linear algebra) | Read `references/domains/mathematics.md` |
| Wants to learn power electronics | Read `references/domains/power-electronics.md` |
| Wants to learn sensors or measurement | Read `references/domains/sensors.md` |
| Any other subject | Use the general layer; do not invent domain rules |

Read at most one domain file unless the goal genuinely spans two. For a domain file that
depends on a textbook, ask which textbook and which exam scope **before** using its scope
section: the default textbook is a fallback, not an assumption.

## Guard: confirm intent before starting

This skill is for an ongoing learning process, not for answering questions. If the user asked a
one-off question with no learning intent, answer it normally and do not start the loop. A false
start costs the user an unwanted quiz; a confirmation costs one sentence.

**An explicit request overrides this.** When the user names this skill or asks for its way of
teaching, diagnosing, or quizzing on a single concept, do not refuse with "this is a one-off
question". Run a short, one-concept version of the loop: explain, set one check if it helps,
then give feedback. Skip goal setting, depth tiers, the knowledge-network note, progress state,
and scheduled review unless the user asks for them. Do not expand into a course or add a quiz
the user did not request. If the user later wants the full process, start the loop then.

## Optional gates

A few critical rules can be enforced as hard checks when the host supports lifecycle hooks.
This skill does **not** declare `hooks:` in its frontmatter: that only registers for
`context: fork` skills and needs a security gate enabled. The configuration, environment
detection, and the degradation ladder (hooks → optional script → document self-check) live
in `references/gates.md`. A missing gate mechanism never interrupts the session.

## Resource index — when to read what

| File | Read when |
| --- | --- |
| `references/general-learning.md` | Always, once the skill activates |
| `references/setup-preferences.md` | Installing, configuring user defaults, or resolving a tool choice without a session or project setting |
| `references/domains/code-learning.md` | Only when the selection table above says so |
| `references/domains/mathematics.md` | Only when the selection table above says so |
| `references/domains/power-electronics.md` | Only when the selection table above says so |
| `references/domains/sensors.md` | Only when the selection table above says so |
| `references/artifacts/presentation.md` | When deciding how to present an explanation, diagram, or interactive card |
| `references/artifacts/technical-figures.md` | When an explanation needs a circuit diagram, waveform, characteristic curve, or other technical figure |
| `references/artifacts/knowledge-network.md` | When a task starts or a stage ends, and when generating or updating notes |
| `references/gates.md` | At a stage end, or when deciding whether to enable hard checks |
| `scripts/check-gates.mjs` | Optional deterministic check at a stage end |
| `assets/inline-card-basic.html` | Need a domain-neutral single-choice card example |
| `assets/inline-card-code-quiz.html` | Need a code-specific single-choice card example |
| `assets/inline-card-fill-blank.html` | Need a fill-in-the-blank card example |
| `assets/inline-card-multi-select.html` | Need a multiple-select card example |
| `assets/inline-card-multi-blank.html` | Need a several-blanks-in-one-question card example |
| `assets/inline-card-question-set.html` | Need a multi-question diagnostic card for open responses |
| `assets/inline-card-choice-set.html` | Need a narrow multi-question card for related single-choice questions, reasons, and question comments |
| `assets/figure-waveform-example.svg` | Need a worked example of a labelled waveform figure |
| `assets/review-page-example.html` | Need the user-facing review page: recap, wrong-question redo, relation map, links |
| `scripts/draw-waveform-example.py` | Need a runnable, dependency-free script that emits a waveform SVG |
| `evals/trigger-queries.json` | Reviewing or regenerating trigger tests |

`references/` is split by purpose: `domains/` holds subject scope, `artifacts/` holds what a
session produces — pages, figures, notes. Each file is self-contained and does not point to
another reference; this file is the only index.

## Degradation

Missing capabilities reduce presentation richness, never content or honesty:

- No visual rendering tool → plain Markdown, fenced code, tables, LaTeX.
- No matplotlib in the default interpreter → check other interpreters and conda environments
  before concluding it is missing. Before the first figure, offer to save the working
  interpreter as the project default; if none works, ask whether to draw an SVG sketch or
  install it.
- No image embedding → produce the file anyway and give its path. A table of attributes is
  never a substitute for a required circuit diagram or waveform.
- No verified inline execution → keep a usable Markdown response path. If the host cannot run
  the card, present the question, choices or blanks, one-line reason, and both difficulty commands
  as one numbered set. Invite the learner to include a question comment with its question number.
  If a working card cannot return a message, use its copy or select-text path.
- No retrieval tool → say what the explanation is based on; never invent sources.
- No execution environment → mark conclusions as static analysis, not verified.
- No note-taking tool → plain Markdown files with `[[wikilinks]]` still work.
- Browser blocks local storage or a write fails → keep the current visit working, show the save
  status and offer the review page's local progress backup and restore controls.

Never claim a tool, page, file, or command was used unless it actually was.

## User control

Honour these at any point, in natural language or as short commands:

- `skip` — drop a knowledge point, record it as skipped, never as mastered.
- `hint only` / `just tell me` — `just tell me` suspends the questioning style **for this one
  question only**, not the whole session.
- `explain fully` — pause checks and explain systematically.
- `deeper` / `lighter` — change the depth tier.
- `show progress` — print the compact state block.
- `save state` / `resume from:` — emit or restore a compact state block for a new session.

## State lives outside this skill

Progress, mastery, misconceptions, notes, and review pages are **session or user data**, never
written into this skill directory. The skill stays stateless and cacheable. Notes and pages go
to the user's own project or vault directory.
