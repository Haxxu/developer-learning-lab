# Angular Official Source Catalog

## Catalog Metadata

- Source host: `https://angular.dev`
- Checked: 2026-09-07
- Documentation build observed: Angular v22.1.5
- Rule: URLs are version-sensitive. Re-check status before turning a catalog
  entry into a detailed note or production decision.

Only pages with clear application, interview, or prerequisite value are listed.
This is a reading map, not a requirement to study every child page now.

| Root domain | Selected official pages | Why selected |
| --- | --- | --- |
| [Overview](https://angular.dev/overview) | Overview, components, signals, DI, routing, forms, SSR | Platform map and current default direction |
| [Components](https://angular.dev/guide/components) | anatomy, selectors, styling, [inputs](https://angular.dev/guide/components/inputs), [outputs](https://angular.dev/guide/components/outputs), content projection, host elements, [lifecycle](https://angular.dev/guide/components/lifecycle), queries, DOM APIs | Component boundaries and communication |
| [Templates](https://angular.dev/guide/templates) | [bindings](https://angular.dev/guide/templates/binding), events, two-way binding, [control flow](https://angular.dev/guide/templates/control-flow), pipes, `ng-content`, `ng-template`, `ng-container`, variables, `@defer`, expression syntax | Daily template reasoning |
| [Directives](https://angular.dev/guide/directives) | attribute/structural directives, directive composition, `NgOptimizedImage` | Reusable DOM behavior and image optimization |
| [Signals](https://angular.dev/guide/signals) | writable signals, `computed`, `effect`, [linkedSignal](https://angular.dev/guide/signals/linked-signal), signal inputs/queries | Local state and rendering model |
| [Runtime performance](https://angular.dev/best-practices/runtime-performance) | change-detection performance, `OnPush`, loops, pure pipes, deferrable views, images | Client runtime performance; distinct from SSR |
| [RxJS interop](https://angular.dev/ecosystem/rxjs-interop) | `toSignal`, `toObservable`, `takeUntilDestroyed` | Safe boundary between streams and signals |
| [Dependency Injection](https://angular.dev/guide/di) | providers, hierarchical injectors, injection context, tokens, testing/troubleshooting | Service composition and lifetime |
| [Routing](https://angular.dev/guide/routing) | define routes, outlet/links, parameters, child routes, lazy loading, guards, resolvers, events, testing | Navigation and feature boundaries |
| [Forms](https://angular.dev/guide/forms) | reactive forms, typed controls, validation, dynamic forms, template-driven forms, custom controls, testing | Form state and validation |
| [HTTP](https://angular.dev/guide/http) | setup, requests, errors, [interceptors](https://angular.dev/guide/http/interceptors), testing, [httpResource](https://angular.dev/guide/http/http-resource) | Network boundary and async data |
| [Testing](https://angular.dev/guide/testing) | TestBed, component/service/HTTP/router testing, async behavior, coverage | Test strategy and current CLI tooling |
| [SSR](https://angular.dev/guide/ssr) | CSR/SSG/SSR, hydration, incremental hydration, browser-only safety | Rendering mode and deployment trade-offs |
| [Performance](https://angular.dev/guide/performance) | server-side and hybrid-rendering overview | Keeps SSR/hydration separate from runtime performance |
| [ARIA](https://angular.dev/guide/aria/overview) | semantic HTML, ARIA, keyboard, focus | Accessible component behavior |
| [i18n](https://angular.dev/guide/i18n) | marking text, extraction, translations, locale formatting | Localization workflow |
| [Animations](https://angular.dev/guide/animations) | enter/leave animations and accessibility-aware motion | UI transitions without legacy-first APIs |
| [Drag and drop](https://angular.dev/guide/drag-drop) | CDK drag/drop setup, lists, handles, transfer, accessibility | Complex interaction when product need justifies it |

## Status-sensitive Features

- **Signal Forms:** the supplied Forms overview documents signal-form APIs in
  the current documentation. Treat API maturity and package/version support as
  a check-before-use item; learn typed Reactive Forms first for broad existing
  codebase coverage.
- **`httpResource`:** documented as a reactive data-fetching API. Treat it as
  an advanced resource pattern; verify its current API status before adoption.
- **SSR/hydration:** use the SSR guide for server/hybrid rendering behavior,
  not the runtime-performance guide. Browser-only APIs require explicit SSR
  safety handling.
- **Legacy comparison:** NgModule, decorator `@Input`/`@Output`, Karma/Jasmine,
  and class-based interceptors may appear in existing applications. They are
  comparison material, not the primary path for new code.
