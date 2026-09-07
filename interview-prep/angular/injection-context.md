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

## 30-Second Answer - Vietnamese

Injection context là synchronous execution context nơi Angular biết injector
nào sẽ resolve dependency token. Angular tạo context này khi khởi tạo class do
DI quản lý, chạy field initializer, provider/token factory và một số functional
API như guard. Vì vậy `inject()` dùng được trong field initializer nhưng không
dùng được trong `ngOnInit()`. Khi thật sự cần, ta có thể chạy synchronous code
với một injector cụ thể qua `runInInjectionContext()`.

## 30-Second Answer - English

An injection context is a synchronous execution context in which Angular knows
which injector should resolve dependency tokens. Angular creates it while
constructing DI-managed classes, evaluating their field initializers, and
running provider or token factories and supported functional APIs such as
guards. Therefore `inject()` works in a component field initializer, but an
ordinary later method such as `ngOnInit()` has no active injection context.
When necessary, code can run synchronously with an explicit injector through
`runInInjectionContext()`.

## Problem It Solves

Hàm `inject()` không có constructor parameter để suy ra dependency resolution
nên bắt đầu từ đâu. Angular cần biết tại runtime: "injector nào đang sở hữu
request này?" Injection context cung cấp câu trả lời đó trong synchronous stack
frame hiện tại.

## Mental Model

Keep these concepts separate:

```text
token --described by provider--> value/instance
  requested from
injector --searches current scope, then eligible parents--> provider
  made available to inject() by
injection context --temporary synchronous execution frame--> current injector
```

Injector là resolver chứa các provider record theo scope. Injection context là
điều kiện thực thi tạm thời cho phép `inject()` truy cập resolver hiện tại. Hai
khái niệm liên quan nhưng không đồng nghĩa.

## Deep Explanation

Angular thiết lập injection context khi tạo component, directive, pipe hoặc
injectable thông qua DI. Constructor body và field initializer chạy trong quá
trình đó, nên `inject()` có thể resolve token. Provider `useFactory`,
`InjectionToken` factory và framework API được document là chạy trong context
cũng hợp lệ vì cùng nguyên tắc.

Lifecycle hook và event handler chạy sau construction. Việc một function là
method của component không tái tạo construction context, nên gọi `inject()` mới
tại đó sẽ gặp NG0203. Dependency đã capture trước đó vẫn dùng được; chỉ lần gọi
`inject()` muộn là không hợp lệ.

`runInInjectionContext(injector, callback)` tạm thời cung cấp injector đã chọn
cho synchronous code. Nó không phải ambient async state: code sau `await` hoặc
trong callback chạy muộn đã ra ngoài stack frame đó. Thiết kế đơn giản hơn
thường là inject dependency lúc construction rồi truyền value vào function
thông thường.

Injection context trả lời khi nào và từ current injector nào resolution có thể
bắt đầu. Provider scope trả lời provider record nằm ở đâu và ai dùng chung một
instance. Root provider thường dùng chung toàn application; component provider
tạo instance gắn với component instance và descendant injector tree phù hợp.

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

Field initializer chạy khi Angular tạo `SaveButton`. Event handler chạy sau chỉ
dùng dependency đã resolve; nó không gọi lại `inject()`.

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

`ngOnInit()` chạy sau construction, khi construction-time injection context đã
không còn active.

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

Các câu hỏi giữ bằng English để luyện interview language cùng technical depth.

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

> Vietnamese answer:
>
> English answer:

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
