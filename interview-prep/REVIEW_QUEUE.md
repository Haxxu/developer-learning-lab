# Review Queue

This file owns the **interview lane's actionable recall queue**: topics that are
due, weak, or next. Topic explanations and mastery evidence stay in the topic
note; completed session evidence stays in `SESSION_LOG.md`.

Use calendar dates only after a first successful recall establishes the review
sequence. Do not award confidence for reading or recognition.

## Today

| Topic | State | Confidence | Task | Next review |
| --- | --- | ---: | --- | --- |
| [Angular Injection Context](angular/injection-context.md) | New | 1/5 | Answer diagnostics without notes, study the note, then implement the proposed exercise | Set after first recall |

## This Week

- Complete the Injection Context mini exercise in the Angular project.
- Give a 30-second explanation without notes.
- Compare a root provider with a component-scoped provider.
- After the first successful recall, schedule +1 and +3 day reviews.

## Diagnostic Questions

Answer these before reading the topic note:

1. What problem does Dependency Injection solve, beyond shortening object
   construction syntax?
2. What is an injector, and how does it use a provider to resolve a token?
3. What exactly makes a piece of executing code an injection context?
4. Why can `inject()` work in a field initializer but fail in `ngOnInit()`?
5. How does moving a provider from `providedIn: 'root'` to a component's
   `providers` array change instance lifetime and visibility?

## Weak Topics

- Injection context versus injector: unassessed.
- Provider scope and instance lifetime: unassessed.
- Injection timing and NG0203 failure: unassessed.

## Review History

Add one short row only after an actual recall attempt.

| Date | Topic | Result/evidence | Confidence | Next review |
| --- | --- | --- | ---: | --- |
