# Components and Templates Questions

Active recall only. Source: https://angular.dev/guide/components and
https://angular.dev/guide/templates.

## Core

1. [VI/EN] Component gồm những phần nào? / What parts make up a component?  
   - Level: Core | Type: Definition | Prerequisites: [] | Related topic: [anatomy](../components/component-anatomy-and-tree.md)
2. [VI/EN] Host element và component view khác gì? / How do host and view differ?  
   - Level: Core | Type: Mechanism | Prerequisites: [component anatomy] | Related topic: [anatomy](../components/component-anatomy-and-tree.md)
3. [VI/EN] `imports` của standalone component làm gì? / Why declare standalone imports?  
   - Level: Core | Type: Mechanism | Prerequisites: [component anatomy] | Related topic: [anatomy](../components/component-anatomy-and-tree.md)
4. [VI/EN] Interpolation, property binding, attribute binding khác nhau? / How do these bindings differ?  
   - Level: Core | Type: Comparison | Prerequisites: [templates] | Related topic: [binding](../templates/template-binding.md)
5. [VI/EN] `$event` là gì với browser event và child output? / What can `$event` contain?  
   - Level: Core | Type: Mechanism | Prerequisites: [event binding] | Related topic: [communication](../components/component-communication.md)
6. [VI/EN] Parent-child data flow nên đi hướng nào? / What is data-down/events-up?  
   - Level: Core | Type: Definition | Prerequisites: [inputs/outputs] | Related topic: [communication](../components/component-communication.md)
7. [VI/EN] `@if` và `@for` tạo UI gì? / What views do `@if` and `@for` create?  
   - Level: Core | Type: Definition | Prerequisites: [templates] | Related topic: [control flow](../templates/control-flow-and-track.md)
8. [VI/EN] Vì sao `product.id` tốt hơn `$index`? / Why track by product ID?  
   - Level: Core | Type: Mechanism | Prerequisites: [@for] | Related topic: [control flow](../templates/control-flow-and-track.md)

## Common interview

9. [VI/EN] Khi nào tách một component? / When should you split a component?  
   - Level: Common interview | Type: Scenario | Prerequisites: [component tree] | Related topic: [anatomy](../components/component-anatomy-and-tree.md)
10. [VI/EN] Khi nào dùng `model()` thay input/output? / When is a model input appropriate?  
   - Level: Common interview | Type: Comparison | Prerequisites: [communication] | Related topic: [communication](../components/component-communication.md)
11. [VI/EN] Output có bubble như DOM event không? / Do outputs bubble like DOM events?  
   - Level: Common interview | Type: Mechanism | Prerequisites: [outputs] | Related topic: [communication](../components/component-communication.md)
12. [VI/EN] `ng-content` giải quyết vấn đề gì? / What problem does content projection solve?  
   - Level: Common interview | Type: Definition | Prerequisites: [components] | Related topic: [components map](../components/README.md)
13. [VI/EN] Khi nào cần attribute binding? / When is attribute binding needed?  
   - Level: Common interview | Type: Scenario | Prerequisites: [binding] | Related topic: [binding](../templates/template-binding.md)
14. [VI/EN] `@if` khác CSS hidden thế nào? / How does `@if` differ from CSS hiding?  
   - Level: Common interview | Type: Comparison | Prerequisites: [control flow] | Related topic: [control flow](../templates/control-flow-and-track.md)
15. [VI/EN] `ng-template` và `ng-container` dùng khi nào? / When use each?  
   - Level: Common interview | Type: Comparison | Prerequisites: [templates] | Related topic: [templates map](../templates/README.md)
16. [VI/EN] Template expression bị giới hạn vì sao? / Why is a template expression constrained?  
   - Level: Common interview | Type: Mechanism | Prerequisites: [templates] | Related topic: [templates map](../templates/README.md)

## Follow-up / mechanism

17. What happens if a standalone child is absent from `imports`?  
   - Level: Advanced | Type: Failure case | Prerequisites: [standalone imports] | Related topic: [anatomy](../components/component-anatomy-and-tree.md)
18. Why can unstable tracking break focus or input state?  
   - Level: Advanced | Type: Mechanism | Prerequisites: [track] | Related topic: [control flow](../templates/control-flow-and-track.md)
19. How do input transforms differ from mutating an input in a child?  
   - Level: Advanced | Type: Comparison | Prerequisites: [inputs] | Related topic: [communication](../components/component-communication.md)
20. What is the render/lifecycle risk of direct DOM manipulation?  
   - Level: Advanced | Type: Failure case | Prerequisites: [components] | Related topic: [components map](../components/README.md)
21. Why should a card emit intent rather than mutate a parent collection?  
   - Level: Advanced | Type: Mechanism | Prerequisites: [communication] | Related topic: [communication](../components/component-communication.md)

## Scenario / debugging

22. A sorted pricing list shows edits on the wrong row. Diagnose `track`.  
   - Level: Advanced | Type: Failure case | Prerequisites: [@for] | Related topic: [control flow](../templates/control-flow-and-track.md)
23. A child needs to notify its parent of selection. Design the event payload.  
   - Level: Common interview | Type: Scenario | Prerequisites: [outputs] | Related topic: [communication](../components/component-communication.md)
24. A page component has catalog, cart, payment, and map logic. Propose boundaries.  
   - Level: Common interview | Type: Scenario | Prerequisites: [component tree] | Related topic: [anatomy](../components/component-anatomy-and-tree.md)
25. A template uses `document.querySelector` for normal state. What replace it?  
   - Level: Common interview | Type: Failure case | Prerequisites: [binding] | Related topic: [binding](../templates/template-binding.md)

## Project experience

26. Describe one truthful Angular multi-step flow: component boundaries and data ownership.  
   - Level: Common interview | Type: Experience | Prerequisites: [components] | Related topic: [anatomy](../components/component-anatomy-and-tree.md)
27. In a pricing/payment or vehicle/tour flow, how did you keep child UI concerns distinct from API flow?  
   - Level: Common interview | Type: Experience | Prerequisites: [communication] | Related topic: [communication](../components/component-communication.md)
