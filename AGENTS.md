# Repository Guidelines

## Project Structure

This repository is a small, dependency-free CSS framework with a browser demo:

- `framework.css` contains the framework. Keep its cascade layers in the declared order: `reset`, `tokens`, `layout`, `components`, `utilities`.
- `life-css.html` is the demo page and links to `framework.css` externally.
- There are currently no source, asset, or test directories. Add files only when the project needs them, and keep the demo representative of framework features.

## Development and Verification

There is no build system, package manager manifest, or automated test suite. The framework is plain CSS and should remain free of preprocessors and external dependencies.

- Open `life-css.html` directly in a modern browser for a quick review.
- For local HTTP testing, run `python -m http.server 8000` from the repository root and visit `http://localhost:8000/life-css.html`.
- Check the page at narrow and wide viewport sizes, in light and dark color schemes, and with keyboard navigation after changing styles.

## Style and Naming

Use two spaces for indentation in HTML and CSS. Put each cascade layer's rules inside its matching `@layer`; keep shared values as semantic custom properties in `:root` and theme overrides. Prefer mobile-first rules, then use the documented `sm` (640px), `md` (768px), `lg` (1024px), and `xl` (1280px) breakpoints. Component classes use descriptive names such as `.btn-primary` and `.form-group`; utility classes use concise scale-based names such as `.gap-4` and `.px-2`. Keep selectors shallow, preserve visible `:focus-visible` styles, and respect `prefers-reduced-motion`.

## Testing Guidelines

No test framework or coverage requirement is configured. For each change, manually verify affected components in `life-css.html`, including responsive behavior and contrast in both themes. If automated checks are introduced, document their command here and keep tests named after the behavior they cover.

## Commits and Pull Requests

No Git history or commit convention is available in this workspace. Use short imperative commit subjects, for example `Add responsive form utilities`. Pull requests should summarize the user-facing change, list manual verification performed, and include screenshots for visual changes. Call out any new dependency or browser requirement explicitly.
