## 2024-08-19 - Replace Scroll Event with IntersectionObserver
**Learning:** Using `window.addEventListener("scroll")` with `getBoundingClientRect()` forces synchronous layout calculation on every scroll event, which can block the main thread and cause scrolling jank, especially with many observed elements.
**Action:** Use `IntersectionObserver` instead for performant scroll-based revealing, and call `observer.unobserve()` immediately after the element is revealed to eliminate ongoing performance overhead.
