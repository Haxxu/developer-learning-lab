# Dependency Injection Concept Map

## Priority

**Phase 4 — Core.** DI separates a consumer from dependency construction.
Providers associate tokens with values/factories/classes; injectors resolve those
providers through scope and hierarchy.

## Learn After Signals and Lifecycle

- Services, providers, tokens, `inject()` versus constructor injection.
- Environment and element injector hierarchy, provider scope, lifetime.
- Injection Context and `runInInjectionContext` as a later subtopic.
- DI testing, circular dependencies, and troubleshooting.

`[Injection Context](../injection-context.md)` is retained as an encountered
question, not a current lesson.

## Official Sources

- https://angular.dev/guide/di
- https://angular.dev/guide/di/hierarchical-dependency-injection
- https://angular.dev/guide/di/dependency-injection-context
