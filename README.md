# Mindocs

A minimal, clean Hugo theme for documentation and blogs.

## Features

- Fixed top header with site title (linked to home), main navigation, and a theme toggle
- Left sidebar listing all sections and their articles (hidden on the home page and narrow screens)
- Sticky table of contents sidebar on content pages with headings
- Light/dark theme toggle with system preference detection and persistence
- Optional GitHub repository link button in the header
- Responsive layout: sidebars collapse on narrow screens
- CSS variables for all colors, with full light and dark theme support
- No external dependencies

## Installation

Clone or download this theme into your Hugo site's `themes/` directory:

```bash
git clone https://github.com/cqroot/hugo-theme-mindocs.git themes/mindocs
```

Then reference it from your site's `hugo.toml`:

```toml
theme = "mindocs"
```

## Configuration

### Site Parameters

All optional parameters go under `[params]` in `hugo.toml`:

```toml
[params]
  github = "https://github.com/your-username/your-repo"
```

Replace `your-username/your-repo` with your own repository. To host this theme
itself, see [cqroot/hugo-theme-mindocs](https://github.com/cqroot/hugo-theme-mindocs).

| Key      | Description                                                                                  |
| -------- | -------------------------------------------------------------------------------------------- |
| `github` | URL of the GitHub repository. When set, a GitHub icon button appears in the header. Hidden if unset. |

### Menu

Define the main menu in `hugo.toml`:

```toml
[[menus.main]]
  name = 'Home'
  pageRef = '/'
  weight = 10

[[menus.main]]
  name = 'Posts'
  pageRef = '/posts'
  weight = 20

[[menus.main]]
  name = 'Tags'
  pageRef = '/tags'
  weight = 30
```

## Theme Behavior

### Layout

- **Header**: Fixed to the top of the viewport. Contains the site title (linked to home),
  main navigation, optional GitHub link, and theme toggle.
- **Left sidebar**: Sticky, groups pages by the first-level subdirectory of each top-level
  section and renders the tree recursively. Hidden on the home page. Hidden on screens
  narrower than 1100px.
- **Table of contents**: Sticky on the right, shown only on pages that contain headings.
  Hidden on screens narrower than 900px.
- **Footer**: Simple copyright line.

### Theme Toggle

The theme toggle button is always present in the header. The initial color mode
is determined by:

1. The user's previous choice (stored in `localStorage` under the `theme` key)
2. The system preference via `prefers-color-scheme`
3. Light mode as a final fallback

While no explicit choice is stored, the theme follows the system preference
automatically (including live updates when the OS theme changes). Once the user
clicks the toggle, their choice is persisted and overrides the system preference.

### Table of Contents

A sticky TOC sidebar is rendered on pages that contain headings. Pages without
headings show no sidebar.

### Anchor Scrolling

Anchor links (including TOC entries) scroll so the target heading lands
directly below the fixed header. The header height is defined as the CSS
variable `--header-h` (3rem by default) and is referenced by `scroll-padding-top`
and `scroll-margin-top` to keep all offsets consistent.

### Sidebar Grouping

For each top-level section (e.g. `docs`, `posts`), the sidebar iterates its
first-level subdirectories. Each subdirectory becomes its own `sidebar-section`
with the directory's title (from `_index.md`, or the directory name as fallback)
as the heading, and its articles and nested subdirectories are listed inside.
Items within each group are sorted by `Pages.ByWeight` and rendered
recursively, so deeply nested sections (such as `docs/go/01-data-types/`) are
shown in full. Loose pages sitting at the root of a top-level section (no
subdirectory) are listed flat at the bottom without a heading. Sections that
contain no pages are skipped.

## Customization

The theme exposes CSS variables for all colors at two levels:

- `:root` — light theme defaults
- `[data-theme="dark"]` — dark theme overrides

The most useful variables:

```css
--bg, --fg           /* page background and text */
--link               /* main content link color */
--heading-h1..h5     /* heading colors */
--nav-fg, --nav-hover /* sidebar and nav link colors */
--code-bg, --code-fg /* code block colors */
--border             /* general separator color */
```

## Project Structure

```
.
├── archetypes/
├── assets/
│   ├── css/
│   │   ├── components/
│   │   │   ├── back-to-top.css
│   │   │   ├── footer.css
│   │   │   ├── header.css
│   │   │   ├── sidebar.css
│   │   │   └── toc.css
│   │   └── main.css
│   └── js/
│       └── main.js
├── exampleSite/
│   ├── content/
│   └── hugo.toml
├── layouts/
│   ├── _partials/
│   │   ├── footer.html
│   │   ├── github.html
│   │   ├── head/
│   │   │   ├── css.html
│   │   │   └── js.html
│   │   ├── header.html
│   │   ├── head.html
│   │   ├── menu.html
│   │   ├── sidebar.html
│   │   ├── terms.html
│   │   └── toc.html
│   ├── baseof.html
│   ├── home.html
│   ├── page.html
│   ├── section.html
│   ├── taxonomy.html
│   └── term.html
├── static/
└── README.md
```

## License

MIT
