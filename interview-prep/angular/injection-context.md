# Angular Injection Context

## Learning Metadata

- State: New
- Confidence: 1/5
- Evidence: Familiar with `service = inject(Service)`, but the underlying
  context has not yet been explained or applied without notes.
- First studied: Not started
- Review sequence: +1, +3, +7, +14, +30 days after first successful recall
- Next review: Set after the first recall attempt

## Central Interview Question

What is an Angular injection context, and why does `inject()` work in some
places but throw NG0203 in others?

## 30-Second Answer

An injection context is a synchronous execution context in which Angular knows
which injector should resolve dependency tokens. Angular creates it while
constructing DI-managed classes, evaluating their field initializers, and
running provider or token factories and supported functional APIs such as
guards. Therefore `inject()` works in a component field initializer, but an
ordinary later method such as `ngOnInit()` has no active injection context.
When necessary, code can run synchronously with an explicit injector through
`runInInjectionContext()`.

## Problem It Solves

The standalone `inject()` function has no constructor parameter from which to
infer where dependency resolution should begin. Angular needs a runtime answer
to: "Which injector owns this request right now?" The injection context carries
that answer for the current synchronous stack frame.

## Mental Model

Keep these concepts separate:

```text
token --described by provider--> value/instance
  requested from
injector --searches current scope, then eligible parents--> provider
  made available to inject() by
injection context --temporary synchronous execution frame--> current injector
```

An injector is a resolver with scoped provider records. An injection context is
the temporary execution condition that lets `inject()` access the current
resolver. They are related, but they are not synonyms.

## Deep Explanation

Angular establishes an injection context while it creates a component,
directive, pipe, or injectable through DI. The class constructor body and field
initializers execute during that creation, so `inject()` can resolve a token
there. Provider `useFactory` functions, `InjectionToken` factories, and
framework APIs documented to run in context are valid for the same reason.

Lifecycle hooks and event handlers run later. Being a method on a component
does not recreate the construction context, so a new `inject()` call there
fails with NG0203. The dependency that was captured earlier remains usable;
only the late attempt to call `inject()` is invalid.

`runInInjectionContext(injector, callback)` temporarily supplies a chosen
injector to synchronous code. It is not ambient async state: calls after an
`await` or inside a later callback are outside that stack frame. Usually the
simpler design is to inject dependencies during construction and pass them to
ordinary functions.

Injection context answers when and from which current injector resolution may
start. Provider scope answers where a provider record lives and therefore who
shares an instance. A root provider is generally app-wide; a component provider
creates an instance associated with that component instance and makes it
available to the appropriate descendant injector tree.

## Minimal Correct Example

```ts
import { Component, inject } from '@angular/core';
import { AuditService } from './audit.service';

@Component({
  selector: 'app-save-button',
  template: `<button (click)="save()">Save</button>`,
})
export class SaveButton {
  private readonly audit = inject(AuditService);

  save(): void {
    this.audit.record('save');
  }
}
```

The field initializer runs while Angular constructs `SaveButton`. The later
event handler uses the already-resolved dependency; it does not call `inject()`
again.

## Incorrect Example

```ts
import { Component, OnInit, inject } from '@angular/core';
import { AuditService } from './audit.service';

@Component({ selector: 'app-broken', template: '' })
export class Broken implements OnInit {
  ngOnInit(): void {
    const audit = inject(AuditService); // NG0203 at runtime
    audit.record('init');
  }
}
```

`ngOnInit()` executes after construction, when that construction-time injection
context is no longer active.

## Common Mistakes

- Treating every component method as an injection context.
- Confusing "service is provided" with "`inject()` may be called here." A valid
  provider can exist while the call site still lacks an injection context.
- Calling `inject()` after an `await` inside `runInInjectionContext()`.
- Using `runInInjectionContext()` to hide dependencies instead of injecting
  once and passing values explicitly.
- Assuming `providedIn: 'root'` and component `providers` have the same sharing
  and lifetime behavior.

## Follow-Up Questions

1. Why can a functional route guard call `inject()`?
2. Does moving the same call into a helper function preserve the context? Under
   what condition?
3. Why does `runInInjectionContext()` require an injector argument?
4. What happens if `inject()` is called after an `await` in its callback?
5. How are injection context and provider scope independent?
6. When would `assertInInjectionContext()` improve a custom `injectX()` helper?

## Mini Exercise

Proposed location:
`../../angular/src/app/lessons/02-dependency-injection/injection-context/`
(repository path: `angular/src/app/lessons/02-dependency-injection/injection-context/`).

Create this skeleton only when beginning the exercise:

```text
injection-context/
|- activity-log.service.ts
|- injection-context-practice.ts
|- injection-context-practice.html
`- injection-context-practice.spec.ts
```

Requirements:

1. Provide `ActivityLogService` at the practice component level.
2. Resolve it once in a valid field initializer and display a stable instance
   ID.
3. Add a child component and predict whether it receives the same instance.
4. Add one deliberately late `inject()` attempt behind a separate action,
   observe NG0203, then replace it by using the captured dependency.
5. Write a test proving that two practice-component instances do not share the
   component-scoped service.

Before coding, write the expected instance-sharing results. AI should review
the implementation but not provide the completed solution unless requested.

## My Answer Without Notes

> Write a 30-90 second answer here after closing this note.

## Connection to Real Projects

- The current Angular lesson uses component field initializers such as
  `signal(...)`; the proposed exercise adds `inject(...)` at the same class
  initialization stage so its timing can be compared explicitly.
- In enterprise Angular flows, choosing root versus feature/component scope can
  decide whether multi-step screens share state or receive isolated instances.
  Validate this against a concrete past feature before turning it into an
  interview story.

## Related Topics

- Dependency Injection.
- Injector hierarchy and resolution modifiers.
- Provider scope and service lifetime.
- Functional router guards.
- Testing scoped providers.

## Official Sources

- https://angular.dev/guide/di/dependency-injection-context
- https://angular.dev/guide/di
- https://angular.dev/guide/di/hierarchical-dependency-injection
- https://angular.dev/api/core/runInInjectionContext
- https://angular.dev/api/core/assertInInjectionContext

## Review Log

| Date | Recall evidence | Gap | Confidence | Next review |
| --- | --- | --- | ---: | --- |
