# Interview Roadmap

This roadmap is priority-driven, not an obligation to study every item at once.

## Knowledge Layers

| Layer | Role | Topics |
| --- | --- | --- |
| Framework | Application structure and conventions | Angular, Spring Boot |
| Language/runtime | Code behavior beneath frameworks | JavaScript/TypeScript, Java Core/JVM |
| Persistence | Durable data and query behavior | SQL, PostgreSQL, transactions, indexes |
| Backend design | Service reliability and communication | Cache, rate limit, queue, retry, idempotency |
| Infrastructure | Hosting and operations platform | One cloud platform later, after application foundations |

## Priority 1 - Angular

1. Components and component communication.
2. Dependency Injection, injector hierarchy, provider scope, and injection
   context.
3. Lifecycle and render lifecycle; change detection.
4. Signals, `computed`, and `effect`.
5. RxJS, Observable, and subscription management.
6. Reactive Forms.
7. Router, guards, HTTP interceptors, and error handling.
8. Performance and testing.
9. Angular architecture and feature boundaries.

## Priority 2 - JavaScript and TypeScript

Scope and closure; `this`; prototypes; event loop; Promise and async/await;
type narrowing; generics; utility types; decorator and metadata fundamentals;
immutability and value/reference behavior.

## Priority 3 - Java Core

OOP and SOLID; collections; `List`, `Set`, and `Map`; `equals()` and
`hashCode()`; generics; exceptions; Stream API; `Optional`; immutable objects;
basic threads and concurrency; practical heap, stack, JVM, and garbage
collection.

## Priority 4 - Spring Boot

IoC and DI; beans and lifecycle; component scanning; `@Component`, `@Service`,
and `@Repository`; configuration and profiles; REST request flow; validation;
global exception handling; JPA entity lifecycle; transactions; lazy/eager
loading; N+1 queries; Spring Security foundations; unit and integration tests.

## Priority 5 - SQL and Database

Joins; indexes; transactions; isolation levels; normalization; query plans;
pagination; optimistic/pessimistic locking; SQL performance.

## Priority 6 - Backend and System Design

HTTP; authentication and authorization; cookies, sessions, and JWT; caching;
rate limiting; retry and timeout; idempotency; message queues; logging and
monitoring; basic scaling. Choose one cloud platform only after these
application foundations are stable; do not learn AWS and Azure concurrently.

## First Four Weeks

### Week 1 - Angular DI Mental Model

Prioritize dependency, provider, injector, resolution, injection context,
`inject()`, and provider scope. Complete the Injection Context exercise and
perform the first recall reviews.

### Week 2 - Components and Runtime Lifecycle

Consolidate component communication, lifecycle hooks, render lifecycle, and
change detection. Connect explanations to the existing Angular component
lesson and compare familiar syntax with runtime behavior.

### Week 3 - Signals and RxJS Boundaries

Practice `signal`, `computed`, and `effect`; then contrast synchronous signal
state with Observable streams. Include teardown and subscription-management
failure cases.

### Week 4 - Forms, HTTP, Router, and Testing Slice

Build one small Angular flow using a form, navigation, and an HTTP boundary.
Explain validation, guard/interceptor responsibilities, error handling, and a
focused test. Review weak topics from weeks 1-3 instead of adding cloud topics.
