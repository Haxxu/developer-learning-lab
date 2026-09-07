# Lesson 01 - Components

Official documentation: https://next.angular.dev/guide/components

## Learning Objectives

- Understand what a component is.
- Practice `@Component` metadata, selectors, templates, styles, imports, host elements, component views, and component trees.

## Status

Not started

## Practices

### Practice 01 - ProductList and ProductCard

Create the exercise only when starting Practice 01. Proposed location:
`angular/src/app/lessons/01-components/product-list/`.

```text
product-list/
|- product.model.ts
|- product-list.ts
|- product-list.html
|- product-card.ts
|- product-card.html
`- product-list.spec.ts
```

Requirements:

1. `ProductList` owns a small in-memory product collection.
2. Render one `ProductCard` per product with template control flow.
3. Pass each product from parent to child with an input.
4. Let `ProductCard` emit an "add to cart" or "select" event to its parent.
5. Keep `ProductCard` presentational: it must not own or mutate the product
   collection.
6. Add one focused test for data-down/event-up communication.

Before coding, write down the expected component tree and identify which class
owns each piece of data. Do not copy a solution from the lesson or tutorial.

## Interview Questions

1. What is the responsibility of an Angular component?
2. Explain the relationship between `@Component` metadata, the component class,
   template, host element, and component view.
3. How does a component tree help organize an application compared with a
   single large template?
4. When would you use interpolation, property binding, and event binding?
5. How do parent and child components communicate without giving the child
   ownership of parent state?
6. Why is the ProductList/ProductCard split a useful component boundary?
7. What problem does template control flow solve in a repeated product UI?

## My Notes

- _Add notes while studying._
