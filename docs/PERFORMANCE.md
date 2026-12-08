# Performance guide

This document records what made the app heavy and janky, how it was fixed, and the rules that keep it fast.

## Root causes found

| # | Cause | Why it hurt |
| --- | --- | --- |
| 1 | Global `app/loading.tsx` was a ~500-line 3D scene with per-frame React state and a fake progress bar | It rendered on every navigation that suspended, burning main-thread time exactly when the page was trying to load. |
| 2 | Route transitions used `AnimatePresence mode="wait"` | The old page had to animate out before the new one mounted, adding latency to every navigation and delaying hydration work. |
| 3 | WebGL buttons (`ogl`) on the home page | Each instance ran its own `requestAnimationFrame` loop and GL context, continuously, even off-screen. |
| 4 | Infinite JS animations (framer-motion/GSAP) on the logo, hero orbit, sparkles | Constant main-thread work and style recalculation on an always-visible surface. |
| 5 | `backdrop-filter` on the fixed header, bottom navigation, dock, install prompt and large panels | Every scroll frame re-blurs the content behind a fixed layer, which is very expensive on mobile GPUs. |
| 6 | `background-attachment: fixed` on `body` and large animated `filter: blur` orbs in the hero | Forces repaints on scroll and re-rasterizes big blurred layers. |
| 7 | `images.unoptimized: true` | `sizes` was ignored, so phones downloaded the full-size originals. About 22 MB of unused PNGs also sat in `src/assets`. |
| 8 | Duplicate/heavy dependencies: MUI + Emotion, `react-icons`, `gsap`, `ogl`, `motion` (duplicate of `framer-motion`), `recharts` (unused), `sharp`, shadcn/Base UI leftovers | Larger bundles to download, parse and execute. |
| 9 | Full-store Zustand subscriptions (`useStore()`) | Components re-rendered on every unrelated store update. |
| 10 | `useData` reset pagination in an effect | Requested the old page, then cancelled it and requested page 1. It also depended on an inline-able `transform` callback, which could cause refetch loops. |

## Measured result

Production build (webpack, mocked fonts, all routes combined):

| Metric | Before | After |
| --- | --- | --- |
| Static JS (gzip) | 948 KB | 827 KB |
| Static JS (raw) | 2,961 KB | 2,622 KB |
| JS files | 107 | 99 |
| Direct dependencies removed | — | 15 |
| Asset weight removed from `src/assets` | — | ~25 MB |

These are bundle numbers; the biggest wins for perceived smoothness come from removing continuous main-thread and GPU work (items 1–6), which are not captured by bundle size.

## Rules

1. **No always-running JS animation.** Use CSS keyframes animating `transform`/`opacity` (or the individual `rotate`/`scale` properties). Respect `prefers-reduced-motion` and the in-app reduce-motion setting.
2. **No `backdrop-filter` on persistent fixed/sticky UI.** Use a near-opaque `bg-surface`. Blur is acceptable only on short-lived modal scrims.
3. **Put fixed backgrounds on a `position: fixed` pseudo-element**, not `background-attachment: fixed` (see `body::before` in `globals.css`).
4. **Do not block navigation with exit animations.**
5. **Zustand:** always use selectors. Select primitives or stable references.
6. **Images:** go through `next/image` with accurate `sizes`. The custom loader (`src/lib/imageLoader.ts`) rewrites Cloudinary URLs to `f_auto,q_auto,c_limit,w_<width>`; other sources are returned unchanged.
7. **Dependencies:** prefer native elements/Tailwind and Lucide. Run `npx knip` before adding or after removing code.

## Known trade-offs / future work

- The root layout reads `cookies()` for the locale, which makes every route dynamic (`ƒ`). Moving the locale to a client-side/provider approach or a route segment would allow static rendering of public pages, at the cost of a larger change.
- Below-the-fold home sections fetch on mount. Gating them with an `IntersectionObserver` would cut initial requests.
- ESLint reports React Compiler rules (`set-state-in-effect`, `purity`, `refs`) as warnings; they point at patterns that could be simplified over time.
- Real-device smoothness was not measurable in the audit environment; profile on a mid-range phone with Chrome's Performance panel after deploying.
