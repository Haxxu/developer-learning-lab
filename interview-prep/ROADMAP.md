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

Use approximately 60% of study time for Angular, 30% for Java Core and Spring
Boot, and 10% for SQL or backend fundamentals. These are directional ratios,
not a rigid hourly schedule. Review work may move between days while preserving
the overall balance.

### Week 1 - Dependency Injection Across Frameworks

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Dependency, provider, injector resolution, injection context, `inject()`, and provider scope |
| Java/Spring - 30% | Spring IoC container, constructor injection, bean definitions, and a comparison with Angular DI |
| SQL/backend - 10% | Object/request lifetime as a backend boundary and why scope matters |

Compare the shared inversion-of-control goal while keeping implementation terms
distinct: Angular injector/provider and Spring container/bean. The existing
Injection Context task remains interview-lane work, not completion of the
Components lesson.

### Week 2 - Components, Lifecycle, and Object Design

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Component communication, lifecycle hooks, render lifecycle, and change detection |
| Java/Spring - 30% | Java OOP/interfaces plus Spring bean scope and lifecycle |
| SQL/backend - 10% | Join fundamentals and reading a small relational data flow |

Connect explanations to the existing Components lesson and distinguish familiar
syntax from runtime behavior.

### Week 3 - Reactive State and Collections

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Signals, `computed`, `effect`, RxJS boundaries, and subscription teardown |
| Java/Spring - 30% | Java collections, `equals()`/`hashCode()`, Stream API, and a small Spring service example |
| SQL/backend - 10% | Transaction and isolation fundamentals |

Practice changed scenarios and failure cases rather than adding more APIs.

### Week 4 - One Full-Stack Request Slice

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Forms, HTTP, Router, guards/interceptors, error handling, and focused testing |
| Java/Spring - 30% | Java exceptions plus Spring REST request flow, validation, and global exception handling |
| SQL/backend - 10% | HTTP failure semantics and introductory idempotency |

Trace one small request from Angular to a conceptual Spring/database boundary,
then review weak topics from weeks 1-3 instead of adding cloud topics.
