# Control Flow and Track

## Learning Metadata

- State: New
- Confidence: Not assessed
- Evidence: None yet
- First studied: Not started
- Review sequence: +1, +3, +7, +14, +30 days after first successful recall
- Next review: Not scheduled

## Core Question

`@if`, `@for`, `@switch` giải quyết vấn đề gì, và tại sao `track` quan trọng?

## Vietnamese Explanation

Built-in control flow mô tả conditional và repeated views. `@if` biểu diễn
conditional view; `@for` render collection; `@switch` chọn branch. Với `@for`,
`track` cung cấp stable identity để Angular map item với DOM view đúng khi
collection thay đổi. Unique immutable ID thường tốt hơn `$index` khi list có
insert, remove, filter hoặc reorder.

## Mental Model

```text
products [] --@if empty--> empty-state view
products [] --@for track product.id--> one ProductCard per identity
```

## 30-Second Answer - Vietnamese

Control flow khai báo conditional và repeated views. `@for` dùng `track` để
nhận diện item qua update; với list thay đổi, `product.id` tốt hơn `$index`.
Stable identity giúp Angular reuse đúng DOM view và tránh UI state gắn nhầm item.

## 30-Second Answer - English

Control flow declaratively creates conditional and repeated views. `@for` uses
`track` to identify an item across updates. Use `product.id`, not `$index`, for
a list whose order or contents can change.

## Minimal Correct Code

```html
@if (products.length === 0) {
  <p>No products available.</p>
} @else {
  @for (product of products; track product.id) {
    <app-product-card [product]="product" />
  }
}
```

## Incorrect or Risky Code

```html
@for (product of products; track $index) {
  <app-product-card [product]="product" />
}
```

Index is position, not product identity, so it is risky for reordered business
data.

## Common Mistakes

- Using `$index` as default track for dynamic data.
- Treating `@if` as CSS hiding rather than a conditional view.
- Ignoring stable IDs when a list contains form rows or focus.

## Follow-Up Questions

1. When is `$index` acceptable as a `track` value?
2. What bugs can unstable tracking cause in a form list?
3. How does `@switch` clarify mutually exclusive states?

## Scenario Question

A pricing list is sorted after an API refresh. What track expression would you
choose, and what can go wrong with index tracking?

## Mini Exercise

Plan an empty state with `@if`, a ProductCard list with `@for`, and
`track product.id`. Verify the ID remains stable after sorting.

## Connection to Existing Angular Practice App

The current lesson template already uses `@if` and `@for`. Use the future
ProductList exercise to practice business-item tracking, without replacing it.

## Official Sources

- https://angular.dev/guide/templates/control-flow
- https://angular.dev/guide/templates

## Review Log

| Date | Recall evidence | Gap | Confidence | Next review |
| --- | --- | --- | ---: | --- |
