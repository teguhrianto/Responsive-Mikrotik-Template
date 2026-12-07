# Changelog

## 3.0.0 — 2026-12-07

Complete rewrite of the theme ("Aurora").

### Added

- Dependency-free responsive design system in `css/theme.css`.
- Automatic light/dark theme with a remembered toggle and no flash on load.
- Accessible login form: labels, focus states, password reveal, error alerts,
  skip link, reduced-motion support and 16 px inputs.
- Session overview with stat cards and a proportional download/upload bar.
- Post-login, logout, error and advertisement pages restyled to match.
- Complete Indonesian page set (`id/`) in the new design.
- `docs/research.md` with RouterOS template rules and sources.
- WebP screenshots for the README.
- New Aurora monogram logo and favicon.
- `screenshot/showcase.webp` desktop + mobile hero image.

### Changed

- `login.html`, `status.html`, `logout.html`, `alogin.html`, `error.html`,
  `radvert.html`, `rlogin.html` and `redirect.html` rewritten with semantic HTML5.
- `errors.txt` rewritten in friendlier language (English + Indonesian).
- Language switcher now offers English and Indonesian (`EN` / `ID`).
- Product-style README with a desktop/mobile showcase, screens gallery, RouterOS
  feature table and a collapsible reference.

### Removed

- Bootstrap 4 (`packages/bootstrap/`).
- jQuery, Popper and Tether.
- The Sass build (`sass/`) and CSS source map.
- The 803 KB `img/bg.jpg`; the default background is now pure CSS, with an optional
  `--bg-photo` variable for anyone who wants a photo.
- Old screenshot images (replaced with current WebP captures).
- The old eye/company-name `img/logo.png` (replaced by `img/logo.svg`).

### Compatibility

- RouterOS 6.x and 7.x hotspot servlet variables.
- HTTP-CHAP flow preserved via `md5.js`.
- WISPA XML replies and redirect header directives preserved.
