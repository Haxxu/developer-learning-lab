# Components Concept Map

## Priority

**Current — Core.** A component combines a TypeScript class, `@Component`
metadata, a selector, and a template. Angular renders its view inside the host
element; composed components form the component tree.

## Learn Now

- Anatomy, metadata, selector, standalone `imports`, host element, view, tree.
- Inputs/outputs and parent-owned state.
- Content projection, host bindings/listeners in current style, lifecycle,
  queries, and DOM APIs after the basics.

## Concept Map

```text
component class + metadata
        -> selector creates host element
        -> template renders component view
        -> imports make child components/directives/pipes available
        -> inputs: parent data down; outputs: child events up
```

## Official Sources

- https://angular.dev/guide/components
- https://angular.dev/guide/components/inputs
- https://angular.dev/guide/components/outputs
- https://angular.dev/guide/components/lifecycle
