## 2026-08-20 - Layout Thrashing with Scroll Listeners vs IntersectionObserver
**Learning:** Using `window.addEventListener('scroll')` combined with `getBoundingClientRect()` causes layout thrashing because it synchronously forces the browser to recalculate layouts on every single scroll event tick.
**Action:** Always replace scroll-based visibility checks with `IntersectionObserver`. When the visibility check is only needed once (like for reveal animations), immediately call `observer.unobserve(entry.target)` once the condition is met to completely remove the observation overhead.
