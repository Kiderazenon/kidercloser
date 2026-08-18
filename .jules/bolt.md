## 2026-08-18 - IntersectionObserver over Scroll Event Listeners
**Learning:** Using `window.addEventListener('scroll', ...)` coupled with `element.getBoundingClientRect()` on every scroll tick causes severe layout thrashing and main-thread blocking, drastically impacting frontend performance.
**Action:** Replace scroll event listeners that check for element visibility with `IntersectionObserver`, which asynchronously observes changes in the intersection of a target element with an ancestor or document viewport without thrashing the layout.
