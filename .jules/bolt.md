## 2024-05-18 - Replacing synchronous scroll listener with IntersectionObserver
**Learning:** Found a scroll event listener coupled with `getBoundingClientRect()` used for trigger reveal animations. This executes synchronously on the main thread and causes layout thrashing which is bad for scroll performance.
**Action:** Replace synchronous `window.addEventListener('scroll', ...)` for visibility checks with `IntersectionObserver`. Also, throttle other scroll listeners (like floating CTAs) using `requestAnimationFrame`.
