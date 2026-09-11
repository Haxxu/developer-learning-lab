# Review Queue

This file owns the **interview lane's actionable recall queue**: topics that are
due, weak, or next. Topic explanations and mastery evidence stay in the topic
note; completed session evidence stays in `SESSION_LOG.md`.

Use calendar dates only after a first successful recall establishes the review
sequence. Do not award confidence for reading or recognition.

## Current Interview Focus

| Topic | State | Confidence | Task | Next review |
| --- | --- | ---: | --- | --- |
| [Components and Templates batch](angular/components/README.md) | Started | 3/5 | Rehearse Template binding distinctions: interpolation, property binding, attribute binding, and event binding | 2026-09-13 |

## Current Focus Tasks

- Read the four current notes in `interview-prep/angular/` before planning code.
- Explain component tree, binding, data-down/events-up, `@if`/`@for` and `track`.
- Use ProductList/ProductCard only as a requirements exercise; do not implement it.
- After the first successful recall, schedule the Components review sequence.

## Components Interview Questions

Answer these before reading the topic note:

1. What problem does an Angular component solve compared with putting all UI in
   one template?
2. Explain the relationship between a component class, metadata, template,
   host element, and view.
3. How would you pass product data from ProductList to ProductCard, and how
   would the card notify its parent about a user action?
4. When would you use interpolation, property binding, and event binding?
5. Why should the parent own the product collection rather than each card?
6. What does `@for` improve over manually repeating markup?

## Encountered-Question Backlog

| Topic | State | Confidence | Why it is deferred | Next action |
| --- | --- | ---: | --- | --- |
| [Angular Injection Context](angular/injection-context.md) | New | 1/5 | It is a real encountered knowledge gap, but depends on Phase 3 DI foundations | Keep its note and exercise unchanged; activate after services, providers, and scope |

### Injection Context Questions to Revisit

1. What problem does Dependency Injection solve, beyond shortening object
   construction syntax?
2. What is an injector, and how does it use a provider to resolve a token?
3. What exactly makes a piece of executing code an injection context?
4. Why can `inject()` work in a field initializer but fail in `ngOnInit()`?
5. How does moving a provider from `providedIn: 'root'` to a component's
   `providers` array change instance lifetime and visibility?

## Weak Topics

- Angular Components: component anatomy/tree assessed at 4/5; next improve wording fluency and practical examples.
- Angular Template binding: assessed at 3/5; distinguish property binding from attribute binding and child input binding.
- Injection context versus injector: encountered; deferred to Phase 3.
- Provider scope and instance lifetime: encountered; deferred to Phase 3.
- Injection timing and NG0203 failure: encountered; deferred to Phase 3.

## Review History

Add one short row only after an actual recall attempt.

| Date | Topic | Result/evidence | Confidence | Next review |
| --- | --- | --- | ---: | --- |
| 2026-09-11 | Component anatomy and tree | Improved component definition to class plus `@Component` metadata with selector/template/styles/imports; still omitted selector-to-host rendering and component tree in the final summary | 3/5 | Rehearse before scheduling |
| 2026-09-12 | Component anatomy and tree | Recalled class plus `@Component` metadata, selector finding host element, component instance rendering a view inside host, and root-to-child component tree | 4/5 | 2026-09-13 |
| 2026-09-12 | Template binding | Explained interpolation and event binding direction; still conflated property binding with child inputs only and attribute binding with nested object/property ideas | 3/5 | Rehearse before scheduling |
