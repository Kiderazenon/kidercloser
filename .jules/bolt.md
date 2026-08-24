## 2023-10-24 - IntersectionObserver implementation for reveals
**Learning:** IntersectionObserver is vastly superior to scroll event listeners + getBoundingClientRect() for one-time visual reveals, as it avoids synchronous layout thrashing.
**Action:** When identifying performance bottlenecks related to scroll events, always check if they can be replaced by IntersectionObserver, especially for apply-once classes where `unobserve` can be used.
