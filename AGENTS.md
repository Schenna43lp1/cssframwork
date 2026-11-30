# Repository Guidelines

## Project Structure

- `framework.css` is the public, standalone stylesheet and the source of truth for tokens, layers, components, and utilities.
- `life-css.html` is the live component and responsive-layout demo. Keep examples aligned with the public CSS API.
- `README.md` documents installation, customization, browser assumptions, and known interaction limits.
- There is no generated output, build pipeline, or dependency directory. Keep the framework usable directly from its CSS file.

## Develop and Review

Open `life-css.html` in a current browser, or run `python -m http.server 8000` from the repository root and visit `http://localhost:8000/life-css.html`. Review changed patterns at narrow and wide viewport sizes, under light and dark themes, and using keyboard navigation. No automated test or lint command is configured.

## CSS Conventions

Use two spaces for indentation and keep rules inside the declared cascade layers: `reset`, `tokens`, `layout`, `components`, then `utilities`. Put reusable values in semantic custom properties. Components use names such as `.btn-primary` and `.form-group`; scale utilities use names such as `.gap-4`, `.px-2`, and `md:grid-cols-2`. Keep the CSS mobile-first and use the documented 640, 768, 1024, and 1280px breakpoints. Preserve `:focus-visible`, native control semantics, dark-theme support, reduced-motion behavior, and logical properties where appropriate.

## Public API Changes

Treat class names and custom properties as user-facing API. Update `README.md` and add a representative example to `life-css.html` when adding or changing public tokens, components, or utilities. Avoid silently removing or renaming existing selectors; document any breaking change and update the framework version when preparing a release.

## Commits and Pull Requests

Use short imperative commit subjects (for example, `Add responsive table styles`). Pull requests should describe the visible change, list the viewport/theme/keyboard checks performed, and include screenshots for visual changes. Disclose new browser requirements or dependencies; the framework is intended to stay dependency-free.
