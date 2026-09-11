# Component Anatomy and Tree

## Learning Metadata

- State: Started
- Confidence: 4/5
- Evidence: 2026-09-12 recall connected class, `@Component` metadata, selector, host element, component view, and root-to-child component tree.
- First studied: 2026-09-11
- Review sequence: +1, +3, +7, +14, +30 days after first successful recall
- Next review: 2026-09-13

## Core Question

Một Angular component gồm những phần nào, và component tree giúp chia UI như thế
nào?

## Vietnamese Explanation

Component là boundary cho UI behavior và rendering. `@Component` metadata mô tả
cách Angular dùng class: `selector` xác định host element, template tạo ra
component view bên trong host, và `imports` làm component/directive/pipe có thể
dùng trong standalone template. Khi template chứa selector của component khác,
Angular tạo một instance child; toàn app trở thành component tree.

Không phải mọi phần tử HTML đều cần component. Chọn boundary khi có responsibility,
state, interaction, hoặc reusable UI rõ ràng. Quá to làm state/ownership mơ hồ;
quá nhỏ tạo indirection không có giá trị.

## Mental Model

```text
ProductList class + metadata -> <app-product-list> host
template imports ProductCard  -> <app-product-card> child hosts
each child template           -> child view inside its host
```

## 30-Second Answer - Vietnamese

Angular component là một UI unit gồm TypeScript class, `@Component` metadata,
selector và template. Selector tạo host element, template render component view
bên trong host, và standalone `imports` khai báo template dependency. Khi các
component lồng nhau, chúng tạo component tree; tree này giúp đặt ownership của
state và communication boundary rõ ràng.

## Daily Recall Version - Vietnamese

Angular component là một UI building block trong Angular. Nó gồm một class để
chứa state/logic và `@Component` decorator để khai báo metadata như selector,
template, styles, và imports. Selector giúp Angular tìm host element trong
template; sau đó Angular tạo component instance và render template thành
component view bên trong host element đó. Angular app được xem như một component
tree vì nó bắt đầu từ root component, rồi phân nhánh xuống các child components.

## 30-Second Answer - English

An Angular component is a UI unit made of a TypeScript class, `@Component`
metadata, a selector, and a template. The selector identifies its host element,
the template renders its view, and standalone imports declare template
dependencies. Nested components form a component tree, which makes state
ownership and communication boundaries explicit.

## Minimal Correct Code

```ts
@Component({
  selector: 'app-product-list',
  imports: [ProductCardComponent],
  template: `<app-product-card />`,
})
export class ProductListComponent {}
```

## Incorrect or Risky Code

```ts
@Component({
  selector: 'app-page',
  template: `<!-- one component owns unrelated catalog, cart, payment, map -->`,
})
export class PageComponent {}
```

A giant component hides ownership boundaries and makes isolated testing harder.

## Common Mistakes

- Calling the template itself a component; the class plus metadata and template
  make the component.
- Forgetting a standalone dependency in `imports`.
- Splitting every small element into a component without a behavior or reuse
  boundary.

## Follow-Up Questions

1. What is the difference between a host element and a component view?
2. Why does the component tree matter for DI and queries later?
3. When is a plain HTML element preferable to a new component?

## Scenario Question

A tour booking screen has pricing, traveler details, and payment sections.
Where would you draw component boundaries and which state should remain in the
parent flow?

## Mini Exercise

For the existing ProductList/ProductCard practice, draw the tree and list one
responsibility for each component before writing files. Verify that ProductList
owns the collection and ProductCard only renders one product.

## Connection to Existing Angular Practice App

`angular/src/app/lessons/01-components/components-lesson.ts` is a standalone
component and imports `LinkedSignals`; its route is `/lessons/components-01`.
Use it as evidence of the project convention, not as a solution to the new
exercise.

## Official Sources

- https://angular.dev/guide/components

## Review Log

| Date | Recall evidence | Gap | Confidence | Next review |
| --- | --- | --- | ---: | --- |
| 2026-09-11 | Explained component as class plus `@Component` metadata with selector/template/styles/imports. | Need to include selector-to-host rendering and root-to-child component tree fluently. | 3/5 | Rehearse before scheduling |
| 2026-09-12 | Recalled component class plus metadata, selector finding host element, component instance rendering view inside host, and root-to-child component tree. | Improve fluency and add a concrete Lesson 01 example. | 4/5 | 2026-09-13 |
