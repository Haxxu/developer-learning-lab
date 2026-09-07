# Learning System

## Core Loop

```text
Interview question
-> Concept
-> Minimal example
-> Incorrect example
-> Mini exercise
-> Explain without notes
-> Follow-up questions
-> Review after 1, 3, 7, 14, and 30 days
```

The output of a study session is recall and application evidence, not a count
of pages read.

## Two Parallel Lanes

- **Learning lane:** moves sequentially through documentation and lessons. It
  currently studies Angular Components.
- **Interview lane:** uses active recall for weak or recently encountered
  topics. It currently targets Angular Components. Angular Injection Context
  remains an encountered question in the interview backlog until Phase 3.

The two lanes can share examples and mental models, but they advance
independently. An encountered Injection Context question does not imply that
the Components lesson is complete or that the learning lane has skipped ahead.

## Record Responsibilities

| Record | Single responsibility | Do not store here |
| --- | --- | --- |
| `learning/progress.md` | Current sequential position of the learning lane | Interview queue, explanations, or session history |
| `learning/context.md` | Durable cross-session decisions, gaps, practice context, findings, and handoff notes | Duplicated schedules, per-topic mastery, or transcripts |
| `interview-prep/REVIEW_QUEUE.md` | Actionable interview recall: what is due, weak, or next | Full explanations or completed-session narratives |
| Topic metadata | State, confidence, evidence, and review timing for that one topic | Global priorities or unrelated session results |
| `interview-prep/SESSION_LOG.md` | Concise evidence and gaps from completed learning or mock-interview sessions | Planned work or unverified mastery |

When information changes, update its owner and link to it elsewhere instead of
copying the same mutable status into multiple files.

## Topic State

- `New`: not yet studied or attempted from memory.
- `Learning`: studied, but explanation or application still needs prompts.
- `Reviewing`: can answer and apply with some gaps; scheduled recall continues.
- `Confident`: repeatedly explains and applies without notes across reviews.

## Confidence (0-5)

| Score | Evidence |
| --- | --- |
| 0 | Cannot yet define the topic. |
| 1 | Recognizes terms after seeing them. |
| 2 | Gives a partial explanation with prompts. |
| 3 | Gives a correct basic explanation and completes a small task. |
| 4 | Explains why, failure modes, scope, and trade-offs without notes. |
| 5 | Applies the concept in unfamiliar scenarios and teaches it clearly. |

Reading alone never raises confidence. Record the observable evidence that
justifies a score change.

## Review Scheduling

After the first successful recall, schedule reviews at +1, +3, +7, +14, and
+30 days. A failed recall does not merely add another checkmark: record the gap,
return the topic to `Learning` when appropriate, and restart from a shorter
interval.

At each review:

1. Answer the central question without notes.
2. Explain one incorrect usage and its failure mode.
3. Handle at least one follow-up or changed scenario.
4. Update evidence, confidence, state, and next review date.

## From Tutorial to Owned Knowledge

For each completed feature: explain it, map its request/data flow, identify the
concepts involved, rebuild the important part with the tutorial closed, change
one requirement, identify failures, verify it, and derive interview questions.

## Session Boundaries

- One primary concept or one tightly related cluster per session.
- Prefer official sources and short paraphrases over copied documentation.
- AI may guide, review, and question; the learner writes exercise solutions.
- Log only completed evidence and useful handoff notes.
