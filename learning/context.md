# Learning Context

This file preserves **cross-session context**: durable decisions, known gaps,
practice intent, relevant findings, and handoff notes. It does not own the
learning lane's sequential position, interview review schedule, topic mastery,
or completed session history. GitHub is the source of truth. Read it with
`AGENTS.md` and `learning/progress.md` before continuing work.

## Current Focus

- Learning lane: continue the sequential Angular Components lesson; exact
  position is in `learning/progress.md`.
- Interview lane: use Angular Components for active recall; Angular Injection
  Context remains an encountered question in the backlog. Scheduling is in
  `interview-prep/REVIEW_QUEUE.md`.

## What I Already Know

- Important concepts I am comfortable with: Components contribute to a page UI; a component combines a class with `@Component` metadata such as selector, template, styles, and imports.
- Previous experience relevant to the current track: Not recorded yet.

## What I Am Relearning

- Component anatomy: connect selector to the host element and explain how the template becomes the component view.
- Component tree: express the root-to-child hierarchy beyond a DOM-only description.

## Weak Points

- Need a concrete explanation of how a selector identifies a host and how the template renders its view inside it.
- Need to include the component tree/root-to-child idea when giving a 30-second summary.

## Decisions

- Keep learning context concise and portable in this file; GitHub is the source of truth.
- Do not duplicate information already clearly documented in `learning/progress.md`.
- Do not store full chat transcripts, secrets, credentials, machine-specific paths, private environment details, or unfinished generated solutions.
- Keep Angular as the active framework learning track. Record Vue/Quasar only as prior experience; do not create lessons or projects for them.
- Use `interview-prep/` for active recall, spaced repetition, and mock-interview evidence.

## Current Practice Context

- What I am trying to implement: A minimal blank practice area for Lesson 01.
- Requirements and constraints: Do not implement practices or add later Angular concepts.
- Completed: Lesson container skeleton and route setup.
- Remaining: Study the lesson and start Practice 01.

## Recent Findings

- Official docs: https://next.angular.dev/guide/components

## Next Steps

- Rehearse a 30-second Vietnamese explanation that includes component anatomy, selector-to-host rendering, and the component tree.
- Continue Lesson 01 with template binding only after this explanation is clear; do not implement Practice 01 yet.

## AI Handoff Notes

- Angular project: `angular/` (the working tree currently reflects a rename from `angular-relearn/`; preserve it).
- Lesson skeleton: `angular/src/app/lessons/01-components/`.
- Route: `/lessons/components-01`.
- Start by reading `AGENTS.md`, `learning/progress.md`, and this file.
