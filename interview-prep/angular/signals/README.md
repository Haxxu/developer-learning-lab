# Signals and Rendering Concept Map

## Priority

**Phase 3 — Core.** Signals represent local reactive state; `computed` derives
state; `effect` is for synchronizing with external systems, not for ordinary
derived state. Rendering lifecycle and change detection explain when updates
become visible.

## Learn After Components

- Writable signals, `computed`, component state, immutability, OnPush.
- `effect` cleanup/misuse, `linkedSignal`, equality/untracked reads as advanced.
- Signal inputs/outputs/queries and RxJS interop after communication basics.

## Official Sources

- https://angular.dev/guide/signals
- https://angular.dev/guide/signals/linked-signal
- https://angular.dev/ecosystem/rxjs-interop
- https://angular.dev/guide/components/lifecycle
