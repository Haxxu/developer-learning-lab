# Angular Master Index

`Learn` warrants a note/practice; `Review` is active recall after study;
`Reference` means know the boundary and use official docs when needed. Source
URLs are official Angular docs; see [SOURCE_CATALOG.md](SOURCE_CATALOG.md).

| Domain | Concept | Priority | Prerequisites | Real-project value | Action | Future note | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Components | anatomy, metadata, selector, host, view, tree, standalone imports | Core | TS/HTML | UI and ownership boundary | Learn | `components/component-anatomy-and-tree.md` | [components](https://angular.dev/guide/components) |
| Components | inputs, outputs, model inputs, communication | Core | component tree | reusable child contracts | Learn | `components/component-communication.md` | [inputs](https://angular.dev/guide/components/inputs) |
| Components | projection, host bindings/listeners, lifecycle/render lifecycle, queries, DOM APIs | Common interview | components | composition, timing, focus/measurement | Review | `components/advanced.md` | [components](https://angular.dev/guide/components) |
| Templates | syntax, interpolation, expressions, property/attribute/class/style bindings, events, `$event`, two-way binding | Core | components | declarative DOM and inputs | Learn | `templates/template-binding.md` | [templates](https://angular.dev/guide/templates) |
| Templates | `@if`, `@for`, `@switch`, tracking | Core | binding | status/list UI identity | Learn | `templates/control-flow-and-track.md` | [control flow](https://angular.dev/guide/templates/control-flow) |
| Templates | pipes, `ng-content`, `ng-template`, `ng-container`, variables, `@defer` | Common interview | templates | display/composition/deferred UI | Review | `templates/advanced.md` | [templates](https://angular.dev/guide/templates) |
| State | local state, writable signals, `computed`, signal inputs/outputs/queries | Core | components | predictable reactive UI | Learn | `signals/state.md` | [signals](https://angular.dev/guide/signals) |
| State | `linkedSignal`, `effect`/cleanup/misuse, equality, untracked reads | Advanced | signals | dependent/external synchronization | Reference | `signals/advanced.md` | [signals](https://angular.dev/guide/signals) |
| Rendering | change detection, Default/OnPush, immutable references, signals+OnPush, ChangeDetectorRef, render lifecycle | Core | state | diagnose updates/performance | Learn | `signals/rendering.md` | [runtime](https://angular.dev/best-practices/runtime-performance) |
| Async | RxJS interop, `takeUntilDestroyed`, signals vs Observable | Common interview | signals/RxJS | safe stream boundaries | Review | `http-rxjs/interop.md` | [interop](https://angular.dev/ecosystem/rxjs-interop) |
| Directives | component vs directive, attribute/structural, composition API, NgOptimizedImage | Common interview | templates | reusable DOM behavior/image UX | Review | `dependency-injection/directives.md` | [directives](https://angular.dev/guide/directives) |
| DI | services, DI, providers, tokens, InjectionToken, `inject()` vs constructor | Core | components | decouple construction/use | Learn | `dependency-injection/services.md` | [DI](https://angular.dev/guide/di) |
| DI | provider scope/lifetime, hierarchy, context, `runInInjectionContext`, testing/troubleshooting/cycles | Core | DI/lifecycle | correct instance and failure reasoning | Learn | `injection-context.md` | [DI](https://angular.dev/guide/di) |
| Routing | SPA model, routes/outlet/links/navigation, params/query/fragments/state, children, lazy routes | Core | components | URL-driven feature boundary | Learn | `routing/routes.md` | [routing](https://angular.dev/guide/routing) |
| Routing | functional guards, resolvers, redirects, lifecycle/events, testing, rendering strategies | Common interview | routing/DI | safe navigation/data loading | Review | `routing/advanced.md` | [guards](https://angular.dev/guide/routing/route-guards) |
| Forms | state/validation, typed Reactive Forms, FormControl/Group/Array, validators, value/status changes, dynamic forms | Core | RxJS | enterprise data input | Learn | `forms/reactive.md` | [forms](https://angular.dev/guide/forms) |
| Forms | template-driven, Signal Forms status, CVA, form testing | Common interview | forms | existing/new API trade-offs | Review | `forms/advanced.md` | [forms](https://angular.dev/guide/forms) |
| HTTP | provideHttpClient, HttpClient, typed CRUD, headers/params/options, errors, functional interceptors/auth | Core | DI/RxJS | API boundary | Learn | `http-rxjs/http.md` | [HTTP](https://angular.dev/guide/http) |
| HTTP | retry/timeout/cancel, `httpResource` status, HTTP testing, operators `map`/`tap`/flattening/`catchError`/`finalize`/`shareReplay` | Common interview | HTTP/RxJS | reliable async flow | Review | `http-rxjs/advanced.md` | [httpResource](https://angular.dev/guide/http/http-resource) |
| Testing | strategy boundaries, TestBed, fixture, DOM/user/async tests, service/HTTP/router/directive/pipe tests, doubles | Core | feature phases | prove behavior at right boundary | Learn | `testing/basics.md` | [testing](https://angular.dev/guide/testing) |
| Testing | Vitest, coverage/quality; Karma/Jasmine **Legacy comparison** | Common interview | testing | current vs older project tooling | Review | `testing/tooling.md` | [testing](https://angular.dev/guide/testing) |
| Performance | runtime, OnPush, track, pure pipes, `@defer`, images, bundles/lazy load | Common interview | rendering | responsive client UI | Review | `performance-rendering/runtime.md` | [runtime](https://angular.dev/best-practices/runtime-performance) |
| Rendering | CSR, SSR, SSG, hydration/incremental hydration, browser-only safety, SEO trade-offs | Common interview | HTTP/routing | server/hybrid strategy | Review | `performance-rendering/ssr.md` | [SSR](https://angular.dev/guide/ssr) |
| Production UX | semantic HTML, ARIA, keyboard/focus, i18n/l10n/locale/extraction, animations, CDK drag-drop | Common interview | components | inclusive localized interaction | Review | `production-ux/overview.md` | [ARIA](https://angular.dev/guide/aria/overview) |

**Legacy comparison:** NgModules, decorator `@Input`/`@Output`, Karma/Jasmine,
and class-based interceptors may appear in older code. They are not the primary
new-code path.
