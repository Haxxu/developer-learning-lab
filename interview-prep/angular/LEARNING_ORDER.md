# Angular Learning Order

The order follows conceptual dependencies rather than the Angular sidebar.
Current focus is **Phase 1**. Do not promote Injection Context from the DI
backlog until Phase 4.

| Phase | Goal and concepts | Prerequisites | Small practice outcome | Interview outcome | Not yet |
| --- | --- | --- | --- | --- | --- |
| 1. Components and template fundamentals | Component anatomy/tree, metadata, standalone imports, templates, interpolation, bindings | TypeScript class and HTML basics | Sketch ProductList/ProductCard responsibilities | Explain host, view, class, metadata, template | Signals, DI, RxJS |
| 2. Communication and control flow | inputs, outputs, `$event`, model inputs, content projection, `@if`/`@for`/`@switch`, `track` | Phase 1 | Design list, empty state, selected-product flow | Defend data-down/event-up ownership | Lifecycle, services |
| 3. Signals, lifecycle, change detection | local state, signals, `computed`, effects, rendering lifecycle, OnPush | Phases 1-2 | Refactor local selection state safely | Explain render/update behavior and reference changes | DI, HTTP |
| 4. Directives and DI | directive types, services, providers, tokens, hierarchy, scope, Injection Context | Phases 1-3 | Isolate a component concern into service/directive | Explain injector resolution and lifetime | Router/forms |
| 5. RxJS, HTTP, async state | Observable basics, operators, cleanup, HttpClient, interceptors, resource patterns | Phases 1-4 | Fetch and render a safe loading/error state | Choose stream versus signal and explain cancellation | Routing complexity |
| 6. Routing | routes, links/outlet, params, child/lazy routes, guards, resolvers | Phase 5 | Add a feature route with a parameter | Explain navigation boundaries and guard limits | Forms workflow |
| 7. Forms | typed Reactive Forms, validation, dynamic forms, CVA, template-driven trade-offs | Phases 1-5 | Build a validated dynamic product filter/editor | Explain control state and validation flow | Advanced UX |
| 8. Testing | TestBed, fixture, DOM interaction, service/HTTP/router tests, quality | Phases 1-7 | Test ProductCard communication and one HTTP failure | Select appropriate test boundary | Performance tuning |
| 9. Runtime performance and rendering | OnPush, track, pure pipes, `@defer`, images, CSR/SSR/SSG/hydration | Phases 1-8 | Diagnose one avoidable rendering cost | Separate runtime from SSR trade-offs | Specialized UX |
| 10. Production UX | accessibility, i18n, animations, drag/drop | Phases 1-3; apply later phases where relevant | Improve keyboard/focus and locale behavior | Explain inclusive UX trade-offs | Rare integrations |

## Current Batch

Study in this order:

1. [Component anatomy and tree](components/component-anatomy-and-tree.md)
2. [Template binding](templates/template-binding.md)
3. [Component communication](components/component-communication.md)
4. [Control flow and track](templates/control-flow-and-track.md)

Then design, but do not yet implement, the existing ProductList/ProductCard
exercise in `learning/lessons/angular/01-components.md`.
