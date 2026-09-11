# Template Binding

## Learning Metadata

- State: Started
- Confidence: 3/5
- Evidence: 2026-09-12 recall explained interpolation and event binding direction, but still confused property binding with child input only and attribute binding with nested object/property ideas.
- First studied: 2026-09-12
- Review sequence: +1, +3, +7, +14, +30 days after first successful recall
- Next review: Not scheduled

## Core Question

Interpolation, property binding, attribute binding và event binding khác nhau
ở đâu?

## Vietnamese Explanation

Angular template đọc component state và cập nhật DOM/component input qua binding.
`{{ value }}` render text; `[property]` ghi vào DOM property hoặc component
input; `[attr.name]` ghi HTML attribute; `(event)` lắng nghe event và `$event`
chứa payload. Chọn đúng target quan trọng vì DOM property và HTML attribute
không luôn đồng nghĩa.

## Mental Model

```text
component state --{{ }} / [input]--> rendered view
browser or child output --($event)--> component method
```

## 30-Second Answer - Vietnamese

Interpolation hiển thị giá trị thành text. Property binding cập nhật DOM property
hoặc component input, còn attribute binding cập nhật HTML attribute khi property
không phù hợp. Event binding đưa user event hoặc child output về class qua
`$event`. Nhờ vậy template thể hiện data flow rõ thay vì thao tác DOM thủ công.

## 30-Second Answer - English

Interpolation renders text. Property binding writes to a DOM property or a
component input, while attribute binding writes an HTML attribute when a
property is not the right target. Event binding sends a browser event or child
output back to the class through `$event`, keeping data flow explicit.

## Minimal Correct Code

```html
<img [src]="product.imageUrl" [attr.aria-label]="product.name" />
<button (click)="select(product.id)">Select {{ product.name }}</button>
```

## Incorrect or Risky Code

```ts
document.querySelector('#name')!.textContent = product.name;
```

Direct DOM mutation bypasses Angular's declarative template boundary and is
especially risky for SSR and component tests.

## Common Mistakes

- Treating `[attr.disabled]` and `[disabled]` as interchangeable.
- Mutating DOM to reflect ordinary component state.
- Using `$event` without knowing whether it is a browser event or child output.

## Follow-Up Questions

1. Why can a component input use property-binding syntax?
2. When is attribute binding necessary for ARIA?
3. Why is a template expression not arbitrary JavaScript?

## Scenario Question

How would you bind a product's sold-out state to both a button's disabled
property and an accessible label without querying the DOM?

## Mini Exercise

For ProductCard, plan bindings for product name, price, image alt text, and a
select action. State what `$event` will contain when the child emits its custom
selection output.

## Connection to Existing Angular Practice App

The current lesson template already uses `[formField]`, `@if`, `@for`, and
`(click)`. Identify each direction of data flow before adding ProductCard.

## Official Sources

- https://angular.dev/guide/templates
- https://angular.dev/guide/templates/binding

## Review Log

| Date | Recall evidence | Gap | Confidence | Next review |
| --- | --- | --- | ---: | --- |
| 2026-09-12 | Explained interpolation as text rendering and event binding as browser/child event handling. | Clarify that property binding targets DOM properties or child inputs, and attribute binding targets HTML/ARIA attributes when property binding is not the right target. | 3/5 | Rehearse before scheduling |
