# Mindocs

A minimal, clean Hugo theme for documentation and blogs.

## Features

- Fixed top header with site title (links to home) and main navigation
- Sticky table of contents sidebar on content pages
- Light/dark theme toggle with system preference detection
- Optional GitHub repository link button
- Responsive layout (TOC hidden on narrow screens)
- No external dependencies

## Installation

Clone or download this theme into your Hugo site's `themes/` directory:

```bash
git clone https://github.com/your-username/mindocs.git themes/mindocs
```

Then reference it from your site's `hugo.toml`:

```toml
theme = "mindocs"
```

## Configuration

Add the following to your `hugo.toml`:

```toml
[params]
  github = "https://github.com/your-username/your-repo"
```

The `github` parameter is optional. When set, a GitHub icon button is displayed
in the header next to the navigation. When omitted, the button is hidden.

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

### Theme Toggle

The theme toggle button is always present in the header. The initial color
mode is determined by:

1. The user's previous choice (stored in `localStorage` under the `theme` key)
2. The system preference via `prefers-color-scheme`
3. Light mode as a final fallback

While no explicit choice is stored, the theme follows the system preference
automatically (including live updates when the OS theme changes).

### Table of Contents

A sticky TOC sidebar is rendered on pages that contain headings (h2-h6). Pages
without headings show no sidebar.

### Anchor Scrolling

Anchor links (including TOC entries) scroll so the target heading lands
directly below the fixed header. The header height is defined as the CSS
variable `--header-h` (3rem by default) and is referenced by `scroll-padding-top`
and `scroll-margin-top` to keep all offsets consistent.

## Project Structure

```
.
├── archetypes/
├── assets/
│   ├── css/
│   │   ├── components/
│   │   │   ├── footer.css
│   │   │   ├── header.css
│   │   │   └── toc.css
│   │   └── main.css
│   └── js/
│       └── main.js
├── content/
├── hugo.toml
├── i18n/
├── layouts/
│   ├── _partials/
│   │   ├── footer.html
│   │   ├── github.html
│   │   ├── head/
│   │   ├── header.html
│   │   ├── menu.html
│   │   ├── toc.html
│   │   ├── head.html
│   │   └── terms.html
│   ├── baseof.html
│   ├── home.html
│   ├── page.html
│   ├── section.html
│   ├── taxonomy.html
│   └── term.html
└── static/
```

## License

MIT
