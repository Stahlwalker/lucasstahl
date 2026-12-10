# Background Grid Reference (original)

The site's original background: a 24px checkered grid of 1px lines. Recorded here so we can revert if a replacement doesn't stick.

- **Last commit with this grid:** `e49342c` on `master`
- **Replaced on branch:** `background-fix` (halftone dots)
- **Files involved:** `astro-site/public/assets/css/dark-mode.css`, `about.css`, `blog.css`, `builds.css`, `gems.css`; page-scoped styles in `astro-site/src/pages/seo.astro`, `blog/[slug].astro` and `handbook.astro`; plus `astro-site/src/pages/index.astro` (the ⌘ effect)
- **Follow-up branch:** `background-fix-pages` covered the three page-scoped files above. The last commit with the original grid on those is `e49342c` too.

## Fastest revert

```bash
git checkout master -- \
  astro-site/public/assets/css/dark-mode.css \
  astro-site/public/assets/css/about.css \
  astro-site/public/assets/css/blog.css \
  astro-site/public/assets/css/builds.css \
  astro-site/public/assets/css/gems.css \
  astro-site/src/pages/seo.astro \
  "astro-site/src/pages/blog/[slug].astro" \
  astro-site/src/pages/handbook.astro
```

Or restore from the commit directly: `git checkout e49342c -- <same files>`.

## How the grid worked

Two 1px gradients crossed at 24px. Dark mode used white lines at 3% opacity. Light mode used black lines at 3% opacity. The grid lived in several places, not one:

| Where | Selector | Mode |
|---|---|---|
| `dark-mode.css` | `body` | dark |
| `dark-mode.css` | `.hero-section::before` (animated drift) | dark |
| `dark-mode.css` | `[data-theme="light"] body` | light |
| `dark-mode.css` | `[data-theme="light"] .hero-section` | light |
| `dark-mode.css` | `[data-theme="light"] .featured-content` | light |
| `about.css` | `[data-theme="light"] .about-hero`, `.about-section` | light |
| `blog.css` | `[data-theme="light"] .blog-hero`, `.blog-feed-section` | light |
| `builds.css` | `[data-theme="light"] .builds-hero`, `.builds-section` | light |
| `gems.css` | `[data-theme="light"] .about-hero`, `.gems-section` | light |
| `seo.astro` (scoped) | `[data-theme="light"] .seo-hero`, `.seo-dashboard` | light |
| `blog/[slug].astro` (scoped) | `.blog-post` — a **50px**, blue-tinted grid (`rgba(96, 165, 250, 0.03)`, `background-position: center center`) on a solid `var(--bg-primary, #0a0e27)` | dark |
| `blog/[slug].astro` (scoped) | `[data-theme="light"] .blog-post` — the 24px black grid | light |
| `handbook.astro` (scoped) | **no grid, on purpose.** Flat `body` override (`#1a1a1a` dark, `#f8fafc` light, both `!important`) and an opaque `.handbook-page-container` (`#1a1a1a` dark, `var(--bg-secondary)` light) | both |

Dark mode only had the grid on `body` and the home hero. Every other page inherited it from `body`. Light mode repeated the grid on each page's hero and main section, each with an opaque `var(--bg-secondary)`.

## Original CSS

### Dark `body`

```css
body {
    background-color: var(--bg-primary);
    background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 24px 24px;
    background-position: -1px -1px;
    /* ...color, font, etc. unchanged */
}
```

### Dark home hero

The hero kept a solid `var(--bg-primary)` as its last background layer, and `::before` drew a second grid that drifted.

```css
.hero-section {
    /* ...layout unchanged */
    background:
        radial-gradient(circle at 20% 50%, rgba(34, 211, 238, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(34, 211, 238, 0.07) 0%, transparent 50%),
        var(--bg-primary);
}

.hero-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 24px 24px;
    animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
    0% { transform: translate(0, 0); }
    100% { transform: translate(24px, 24px); }
}
```

### Light `body`

```css
[data-theme="light"] body {
    background-color: var(--bg-secondary);
    background-image:
        linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 24px 24px;
    background-position: -1px -1px;
}
```

### Light home hero and featured section

```css
[data-theme="light"] .hero-section {
    background-color: var(--bg-secondary);
    background-image:
        radial-gradient(circle at 20% 50%, rgba(8, 145, 178, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(8, 145, 178, 0.06) 0%, transparent 50%),
        linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 24px 24px, 24px 24px;
    background-position: 0 0, 0 0, -1px -1px, -1px -1px;
}

[data-theme="light"] .featured-content {
    background-color: var(--bg-secondary);
    background-image:
        linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 24px 24px, 24px 24px;
    background-position: -1px -1px, -1px -1px;
}
```

### Light page sections (about, blog, builds, gems)

The same block, applied to each page's hero and main section. The selectors are listed in the table above. `about.css` uses `background-position: 0 0` on `.about-section`. The others use `-1px -1px`.

```css
[data-theme="light"] .about-hero {
    background-color: var(--bg-secondary);
    background-image:
        linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 24px 24px;
    background-position: -1px -1px;
}
```

### Page-scoped rules that changed on `background-fix-pages`

```css
/* blog/[slug].astro, dark */
.blog-post {
  background-color: var(--bg-primary, #0a0e27);
  background-image:
    linear-gradient(rgba(96, 165, 250, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(96, 165, 250, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  background-position: center center;
}

/* handbook.astro: the flat opt-out (dark, then light) */
:global(body) { background-color: #1a1a1a !important; background-image: none !important; }
:global([data-theme="light"]) body { background-color: #f8fafc !important; background-image: none !important; }

/* handbook.astro: opaque container */
.handbook-page-container { min-height: 100vh; background: #1a1a1a; color: #e4e4e7; }
:global([data-theme="light"]) .handbook-page-container { background: var(--bg-secondary); }
```

The `seo.astro` and light-mode `.blog-post` rules are the same block shown above for the page sections (24px black grid, `var(--bg-secondary)`).

**Handbook note:** its header, sidebar and content panels are opaque by design, so the dots show only in the narrow side margins on wide screens and not at all on phones. In dark mode, making the container transparent also changes the page's outer look from uniform charcoal to charcoal panels on the site's navy.

## Tied to the grid: the ⌘ effect

The home page's ambient ⌘ symbols and lightning bolts (`gridCommandKey` in `astro-site/src/pages/index.astro`) place themselves on the same 24px cells (`CELL = 24`, `OFFSET = -1`). That code was **not changed** on `background-fix`, so the symbols no longer line up with a visible grid. If you revert the grid, they line up again with no further change.

## Things that caught us out

- **Light mode `html` has its own background.** Anything that needs to sit behind content using `z-index: -1` (as the halftone `body::before` does) requires `body { background-color: transparent }` in light mode. An opaque `body` background paints over it.
- **Page sections paint opaque backgrounds.** The old grid hid this, because each section drew its own copy of the grid. A new body-level background only shows if those sections are `transparent`.
