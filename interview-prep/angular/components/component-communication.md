# Component Communication

## Learning Metadata

- State: New
- Confidence: Not assessed
- Evidence: None yet
- First studied: Not started
- Review sequence: +1, +3, +7, +14, +30 days after first successful recall
- Next review: Not scheduled

## Core Question

Parent và child component nên trao đổi data và user intent như thế nào?

## Vietnamese Explanation

Thông thường parent owns shared state và truyền data xuống child bằng input.
Child render data, nhận interaction rồi phát output lên parent; parent quyết
định state change. Current Angular khuyến nghị function-based `input()` và
`output()` cho code mới; decorator `@Input`/`@Output` vẫn được support như
**Legacy comparison**. `model()` phù hợp với component thực sự chỉnh một value,
không phải shortcut cho mọi state sharing.

## Mental Model

```text
ProductList owns products and selectedId
  [product] -> ProductCard renders one product
  (selected) -> ProductList decides what selection changes
```

## 30-Second Answer - Vietnamese

Parent nên own shared state và bind data xuống child qua input. Child giữ UI
responsibility và emit semantic event qua output; parent xử lý event rồi cập
nhật state. Pattern data-down/events-up giúp child reusable và flow dễ test.

## 30-Second Answer - English

The parent should own shared state and bind data down through an input. The
child owns its UI responsibility and emits a semantic event through an output;
the parent handles it and updates state. This keeps the child reusable and
ownership clear.

## Minimal Correct Code

```ts
export class ProductCardComponent {
  product = input.required<Product>();
  selected = output<number>();
}
```

```html
<app-product-card [product]="product" (selected)="selectProduct($event)" />
```

## Incorrect or Risky Code

```ts
// Child reaches into a parent-owned array and mutates it directly.
this.products.splice(0, 1);
```

This hides ownership and couples a presentational card to parent storage.

## Common Mistakes

- Using two-way binding where input plus semantic output is clearer.
- Treating custom outputs as DOM bubbling; they do not bubble.
- Naming outputs after DOM events and making intent ambiguous.

## Follow-Up Questions

1. When is a `model` input appropriate?
2. What does `$event` represent for a custom output?
3. Why are inputs statically declared?

## Scenario Question

In a multi-step booking flow, how would a traveler-form child report a submit
request without owning the booking aggregate?

## Mini Exercise

Specify a `Product` shape, one required ProductCard input, and a `selected`
output carrying the product ID. Verify which ProductList method receives
`$event`. Do not implement the files yet.

## Connection to Existing Angular Practice App

The proposed folder follows `angular/src/app/lessons/01-components/`; current
lesson imports child components directly in standalone metadata.

## Official Sources

- https://angular.dev/guide/components/inputs
- https://angular.dev/guide/components/outputs

## Review Log

| Date | Recall evidence | Gap | Confidence | Next review |
| --- | --- | --- | ---: | --- |
