# Changelog

## Unreleased — Performance and cleanup

### Fixed
- Heavy global loading screen replaced with a static, accessible spinner.
- Route transitions no longer block navigation.
- Continuous WebGL/JS animation removed from buttons, logo and hero; ambient motion is now CSS-only.
- Removed `backdrop-filter` from persistent fixed/sticky UI and `background-attachment: fixed` from `body`.
- Images now honor `sizes` through a custom Cloudinary loader.
- `useData` no longer requests a stale page when filters change.
- Checkout subscribes to the cart store with selectors; the mobile filter drawer does the same for the filter store.
- Broken ESLint setup (`eslint-config-next` version) and a CI workflow that ran `webpack` on a Next.js app with unsupported Node versions.

### PWA / app-like behavior
- Added a real 180px `apple-touch-icon` (it was documented but missing) and a properly padded maskable icon (it was a copy of the regular 512px icon).
- Fixed `theme-color` handling: the theme toggle wrote stale colors and only updated one of the two media-scoped tags.
- iOS status bar set to opaque `black` so it no longer overlaps the fixed header; removed a duplicated `mobile-web-app-capable` tag.
- Touch/standalone CSS: no tap delay, no iOS focus-zoom, no pull-to-refresh or accidental selection in the installed app, `100dvh` instead of `100vh` (`min-h-screen` → `min-h-dvh`).
- Install prompt remembers dismissal for 7 days; manifest gains `launch_handler`; service-worker cache bumped to v3.

### Changed
- MUI Drawer/Slider/icons replaced by a native bottom sheet, `<input type="range">` and Lucide icons.
- `react-icons` replaced by Lucide and inline SVG brand icons.
- Added `.env.example`, a `typecheck` script and a CI workflow (lint, typecheck, test, build on Node 22).
- `useData` no longer accepts the unused `transform` option.

### Removed
- Dependencies: `@mui/material`, `@mui/icons-material`, `@emotion/*`, `react-icons`, `gsap`, `ogl`, `motion`, `recharts`, `sharp`, `cn`, `class-variance-authority`, `@base-ui/react`, `shadcn`, `autoprefixer`.
- ~25 MB of unused PNG assets, unused default Next.js SVGs, and dead modules (WebGL/GSAP components, unused buttons, admin cards, data fixtures, commented-out files).
