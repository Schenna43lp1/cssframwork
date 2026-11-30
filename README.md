# Life CSS

Life CSS is a dependency-free, mobile-first CSS framework. It provides design tokens, responsive layout helpers, accessible component starting points, and a browser demo. Its runtime is plain CSS with no JavaScript or external assets. The release bundle is generated from `framework.css` with a small Node.js copy script and no build dependencies.

## Quick start

### Direct file

Copy `framework.css` into your project and link it from the document head:

```html
<link rel="stylesheet" href="/css/framework.css">
```

Then use the classes in markup:

```html
<main class="container py-8">
  <article class="card">
    <div class="card-body">
      <h1 class="text-2xl font-bold">Hello, Life CSS</h1>
      <p class="text-secondary mt-2">A small, dependency-free starting point.</p>
      <a class="btn btn-primary mt-4" href="/docs">Get started</a>
    </div>
  </article>
</main>
```

Open `life-css.html` directly to browse examples. To serve the repository locally, run `python -m http.server 8000` from its root and visit `http://localhost:8000/life-css.html`.

### CDN after publishing

The repository currently builds an npm-ready package named `life-css-framework`. After the package has been published, pin an exact version for production:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/life-css-framework@1.0.0/dist/life-css.css">
```

jsDelivr can generate the minified form on request:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/life-css-framework@1.0.0/dist/life-css.min.css">
```

For GitHub CDN delivery, publish a public GitHub release with a semver tag (for example `v1.0.0`), then use:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Schenna43lp1/cssframwork@v1.0.0/dist/life-css.css">
```

CDN links above become available only after the corresponding public package or tagged GitHub release exists. Avoid unversioned `latest` URLs in production so deployments stay reproducible.

## What is included

- Ordered cascade layers: `reset`, `tokens`, `layout`, `components`, `utilities`.
- Semantic color, type, spacing, radius, shadow, motion, stacking, and container tokens.
- Light theme by default, automatic system dark theme when no theme is declared, and explicit theme selection.
- Responsive container, 12-column grid, flex helpers, and display/grid variants at `sm` 640px, `md` 768px, `lg` 1024px, and `xl` 1280px.
- Buttons, forms, cards, badges, alerts, navigation, tables, progress, and a CSS-only modal presentation primitive.
- Utilities for spacing, typography, color, sizing, display, borders, radii, shadows, overflow, and visibility.

## Themes and customization

The default theme follows `prefers-color-scheme`. Force a theme on the document root with `data-theme`:

```html
<html lang="en" data-theme="dark">
```

Set `data-theme="light"` to force light mode. Customize colors and other design decisions by redefining the documented custom properties after the framework stylesheet, or put application rules in a later cascade layer:

```css
@layer app {
  :root { --color-primary-bg: #0f766e; --color-primary-hover: #115e59; }
  .brand-mark { color: var(--color-primary-text); }
}
```

The framework declares its layer order. Unlayered author CSS outranks layered CSS; use a later layer such as `app` when you want predictable overrides while keeping your own styles organized.

## Responsive classes

Classes are mobile-first. Prefix responsive utilities with the breakpoint name, escaping the colon in CSS selectors (HTML class attributes do not need escaping):

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">…</div>
<aside class="hidden lg:block">…</aside>
```

The CSS ships as one readable file, so projects can use it directly without a compiler. Responsive utility coverage is intentionally finite; use a small project rule for one-off layouts instead of adding every possible generated class.

## Accessibility and component behavior

The stylesheet preserves browser focus behavior and adds a high-visibility `:focus-visible` ring. It respects reduced-motion preferences, uses native form controls, and supports system and explicit color schemes. Components provide visual patterns only: authors must still supply labels, accessible names, correct heading order, validation messages, and appropriate ARIA semantics.

The `.modal` class can show an element marked with `data-open` or targeted with `:target`. It does not manage focus, keyboard dismissal, scroll locking, or dialog semantics. Use the native `<dialog>` element and its browser behavior for production dialogs; add JavaScript only when needed for the desired interaction.

## Browser support and release notes

Life CSS targets current evergreen browsers with support for CSS custom properties, cascade layers, `color-mix()`, `clamp()`, logical properties, and modern media queries. Older browsers may ignore unsupported enhancements. Check contrast for your customized palette and validate the final interface with keyboard and assistive technology.

Build the release copy with `npm run build`; it writes `dist/life-css.css` from the canonical `framework.css`. The package manifest lists only the CSS bundle and README for publication. No license has been chosen (`UNLICENSED`), so select and add a license before publishing this as an open-source CDN package. Update the package version and CDN examples together for each release. Version: `1.0.0`.
