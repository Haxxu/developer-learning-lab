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

### Phase 1 - Components and Templates

1. Component anatomy and component tree.
2. Templates and binding.
3. Parent-child communication.
4. Template control flow.

### Phase 2 - Component Runtime and State

1. Component state.
2. Signals and computed state.
3. Change detection.
4. Lifecycle and render lifecycle.

### Phase 3 - Services and Dependency Injection

1. Services and Dependency Injection.
2. Providers and injector hierarchy.
3. Provider scope and service lifetime.
4. Injection Context.

### Phase 4 - Application Flows

1. Observable and RxJS.
2. Forms.
3. Router.
4. HTTP and interceptors.

### Phase 5 - Production Readiness

1. Architecture.
2. Performance.
3. Testing.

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

### Week 1 - Component Anatomy and Templates

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Component anatomy, component tree, templates, interpolation, property/event binding, and template control flow |
| Java/Spring - 30% | Java classes, objects, interfaces, and a high-level Spring application map without starting Angular DI |
| SQL/backend - 10% | HTTP request/response fundamentals and the boundary between UI and API |

Start Lesson 01 Components in both lanes. Use the ProductList/ProductCard
exercise to explain a component tree, data flowing down, and events flowing
up. Injection Context remains a Phase 3 backlog question, not this week's
lesson.

### Week 2 - Component Communication and State

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Parent-child communication, template control flow, component state, and an introduction to signals/computed state |
| Java/Spring - 30% | Java OOP, encapsulation, and collections foundations |
| SQL/backend - 10% | Join fundamentals and reading a small relational data flow |

Finish Phase 1 before using Phase 2 state concepts to explain the same
component tree.

### Week 3 - Component Runtime

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Signals/computed state, change detection, lifecycle, and render lifecycle |
| Java/Spring - 30% | Java collections, `equals()`/`hashCode()`, and Stream API |
| SQL/backend - 10% | Transaction and isolation fundamentals |

Practice state changes and render timing before introducing services or RxJS.

### Week 4 - Enter Services and DI

| Allocation | Focus |
| --- | --- |
| Angular - 60% | Services, Dependency Injection, providers, injector hierarchy, and provider scope |
| Java/Spring - 30% | Spring IoC/DI, beans, component scanning, and bean scope comparison |
| SQL/backend - 10% | HTTP failure semantics and introductory idempotency |

Use Injection Context as an encountered interview question only after the Phase
3 foundations are established. Do not introduce RxJS, forms, router, or HTTP
interceptors before Phase 4.
