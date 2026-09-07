# State, Signals, and Change Detection Questions

Source: https://angular.dev/guide/signals. Active recall; no model answers.

1. [VI/EN] Signal là gì và khác plain property? / What is a signal?  
   - Level: Core | Type: Definition | Prerequisites: [components] | Related topic: [signals map](../signals/README.md)
2. [VI/EN] `computed` khác `effect` thế nào? / How do computed and effect differ?  
   - Level: Core | Type: Comparison | Prerequisites: [signals] | Related topic: [signals map](../signals/README.md)
3. [VI/EN] Vì sao immutable update quan trọng với OnPush? / Why do references matter?  
   - Level: Core | Type: Mechanism | Prerequisites: [state] | Related topic: [performance](../performance-rendering/README.md)
4. [VI/EN] Change detection làm gì? / What does change detection do?  
   - Level: Core | Type: Definition | Prerequisites: [templates] | Related topic: [signals map](../signals/README.md)
5. [VI/EN] Khi nào dùng `effect`? / When should you use effect?  
   - Level: Common interview | Type: Scenario | Prerequisites: [computed] | Related topic: [signals map](../signals/README.md)
6. Explain `linkedSignal` and its dependent-state use case.  
   - Level: Advanced | Type: Mechanism | Prerequisites: [signals] | Related topic: [signals map](../signals/README.md)
7. Why can an effect for derived state create bugs?  
   - Level: Advanced | Type: Failure case | Prerequisites: [effects] | Related topic: [signals map](../signals/README.md)
8. A UI fails to update after object mutation under OnPush. Diagnose it.  
   - Level: Common interview | Type: Failure case | Prerequisites: [OnPush] | Related topic: [performance](../performance-rendering/README.md)
9. How would signals help model selection in a multi-step Angular flow?  
   - Level: Common interview | Type: Experience | Prerequisites: [signals] | Related topic: [signals map](../signals/README.md)
10. When would an Observable remain preferable to a signal?  
   - Level: Common interview | Type: Comparison | Prerequisites: [RxJS] | Related topic: [HTTP/RxJS](../http-rxjs/README.md)
