<div align="center">

<img src="screenshot/login-light.webp" alt="Aurora — a modern MikroTik hotspot login page" width="880">

# Responsive MikroTik Template — Aurora

**A modern, dependency-free MikroTik Hotspot theme.**
Responsive, accessible, dark-mode ready, and fast on the slowest guest phone.

[Install](#install) · [Customize](#customize) · [Files](#files) · [Variables](#routeros-variables) · [Troubleshooting](#troubleshooting)

</div>

---

## Why this rewrite

The old template was built on Bootstrap 4, jQuery, Popper, Tether and an
803 KB background photo. Aurora throws all of that away and keeps only what a captive
portal actually needs: HTML, one CSS file, two small JavaScript files, and the
RouterOS `md5.js` required for CHAP.

| | Legacy template | Aurora v3 |
| --- | --- | --- |
| CSS | Bootstrap 4 + theme (≈154 KB) | 27 KB custom, no framework |
| JavaScript | jQuery + Popper + Tether + Bootstrap (≈177 KB) | 4.0 KB vanilla JS |
| Background | 803 KB JPEG | Pure CSS gradient (photo optional) |
| First load | ≈1.2 MB | **≈44 KB** (≈51 KB with CHAP) |
| Layout | Bootstrap grid / floats | CSS Grid, mobile-first |
| Theme | Fixed light | Follows the OS + remembered light/dark toggle |
| Inputs | 14 px | 16 px (no iOS zoom), 54 px tall |
| Accessibility | Low-contrast text, unlabelled fields | Labels, focus rings, ARIA, reduced motion |
| Build step | Sass | None — edit and upload |

No CDN, no Google Fonts, no external requests. Everything loads from the router,
which matters because guests cannot reach the internet before they log in.

> The legacy Bootstrap 4 version lives at
> [teguhrianto/responsive-mikrotik-template-bootstrap4](https://github.com/teguhrianto/responsive-mikrotik-template-bootstrap4).

## Preview

| Desktop · light | Desktop · dark |
| --- | --- |
| ![Login — light](screenshot/login-light.webp) | ![Login — dark](screenshot/login-dark.webp) |

| Mobile · login | Mobile · session |
| --- | --- |
| <img src="screenshot/login-mobile.webp" alt="Mobile login" width="280"> | <img src="screenshot/status-mobile.webp" alt="Mobile session" width="280"> |

| Session | Signed out |
| --- | --- |
| ![Session overview](screenshot/status-light.webp) | ![Signed out](screenshot/logout-light.webp) |

| Connected | Error |
| --- | --- |
| ![Connected](screenshot/connected.webp) | ![Error](screenshot/error.webp) |

Latvian is included as a complete second page set:

<img src="screenshot/login-lv-mobile.webp" alt="Latvian login page" width="280">

## Highlights

- **Tiny and offline-friendly** — ~44 KB first load, no external fonts, scripts or images.
- **Mobile-first** — single column on phones, 16 px inputs, 54 px buttons, safe-area insets.
- **Light + dark** — follows `prefers-color-scheme`, with a toggle remembered in `localStorage`.
- **Accessible by construction** — real `<label>`s, visible focus states, ARIA labels, `prefers-reduced-motion`, high-contrast palette.
- **RouterOS features preserved** — HTTP-CHAP, trial, error messages, advertisements, MAC login, session statistics, WISPA redirects and multi-language directories.
- **Zero build step** — edit the files and upload them with Winbox/WebFig.
- **Progressive enhancement** — the login form works without JavaScript; only CHAP needs it, as RouterOS requires.

## Install

### 1. Upload the theme

1. Download or clone this repository.
2. In Winbox/WebFig open **Files** and create a folder, for example `aurora`.
3. Upload the **contents** of this repository into that folder — including the
   `css`, `js`, `img`, `xml` and `lv` directories.

Do **not** upload `docs/`, `screenshot/`, `README.md`, `CHANGELOG.md`, `LICENSE`,
`.git`, `.github` or `.gitignore`; they are documentation only and waste router storage.

### 2. Point the hotspot profile at the folder

```routeros
/ip hotspot profile set [find] html-directory-override=aurora
```

If `html-directory-override` is missing or the folder does not exist, RouterOS falls
back to `html-directory` (usually `hotspot`). You can also simply replace the files
inside the default `hotspot` folder instead.

### 3. Reload the hotspot page

Open the hotspot in a private window (or hard-refresh) so the old CSS is not cached.
No reboot is required.

**Keep `md5.js` in the root of the HTML directory.** The login page loads it only
when RouterOS enables HTTP-CHAP.

## Customize

### Logo

<img src="screenshot/logo.webp" alt="Aurora monogram logo" width="96">

Replace `img/logo.svg` with your own square mark. The supplied logo is a 64 × 64 SVG
monogram and is displayed at 64 px (56 px on phones). For a raster replacement, export
at 2×/3× (for example 192 × 192 px), keep a square aspect ratio, and update the
`width`/`height` attributes in the pages (and `lv/` pages) if needed. A rectangular
logo may also need `.logo-tile` / `.logo-tile img` adjustments in `css/theme.css`.

### Network name

The name is the RouterOS identity:

```routeros
/system identity set name="Aurora Guest Network"
```

It appears in the eyebrow text, headings and page titles through `$(identity)`.

### Colors

All colors are CSS custom properties at the top of `css/theme.css`:

```css
:root {
  --accent: #4059e8;      /* links, focus ring */
  --btn-1: #4059e8;       /* primary button gradient start */
  --btn-2: #0e7490;       /* primary button gradient end */
  --bg: #eef1f8;          /* page background */
  --panel: #ffffff;       /* form panel */
  --text: #0b1220;        /* main text */
  --danger: #b91c1c;      /* destructive actions */
  --radius-xl: 30px;      /* shell corner radius */
}
```

The dark theme is a second block in the same file (`:root[data-theme="dark"]`).
Keep the button gradient dark enough for white text, or change the button text color.

### Background photo (optional)

The default background is pure CSS. To use a photo, put it in `img/` and add:

```css
:root {
  --bg-photo: url("../img/bg.jpg");
}
```

Resize/compress the photo first — it is downloaded by every guest. Keep it under
~150 KB and remember that it is layered behind the gradient glows.

### Wording

Edit the HTML directly. Useful examples:

- `Username` → `Room number` or `Voucher code`
- `Password` → `Surname` or `PIN`
- `Connect to internet` → `Get online`

Leave every `$(...)` expression untouched; RouterOS replaces those on the server.

### Language

English is the root page set and Latvian is in `lv/`. To add another language:

1. Copy `lv/` to a new folder, for example `id/`, and translate the visible text.
2. Keep `lang="id"` on `<html>` and update the asset paths (`../css/...`).
3. Add a link on the login page:
   `$(link-login-only)?dst=$(link-orig-esc)&amp;target=id`
4. Translate `errors.txt` in that folder.
5. Add the control labels for the new language to `LABELS` in `js/app.js`.

To remove Latvian, delete `lv/` and the `LV` links in `login.html`.

### HTTP-CHAP

CHAP is handled by the hidden `sendin` form and `md5.js`. If `$(chap-id)` is present,
the login form calls `doLogin()` and posts `hexMD5(chap-id + password + chap-challenge)`
instead of the plain password. Do not rename the `login` or `sendin` forms without
updating that function.

## Files

```
.
├── login.html              Sign-in page (CHAP, trial, error)
├── status.html             Session overview (auto-refresh, advertisement)
├── logout.html             Post-logout summary
├── alogin.html             Post-login success + redirect
├── error.html              Fatal error page
├── radvert.html            Advertisement redirect
├── rlogin.html             Redirect to login (WISPA + HTTP 302)
├── redirect.html           Generic redirect
├── errors.txt              Human-readable error messages
├── md5.js                  RouterOS HTTP-CHAP helper (required)
├── favicon.png
├── css/theme.css           Design system (tokens, light/dark, responsive)
├── js/theme.js             Applies the saved theme before first paint
├── js/app.js               Theme toggle, password reveal, traffic bar
├── img/logo.svg            Replace with your logo
├── xml/                    WISPA XML replies (protocol, do not restyle)
├── lv/                     Complete Latvian page set
├── docs/research.md        Research notes and sources
└── screenshot/             README images only — do not upload
```

## RouterOS variables

The theme uses the standard hotspot servlet variables. Do not rename them.

| Variable | Meaning |
| --- | --- |
| `$(identity)` | RouterOS identity / network name |
| `$(username)` | Username of the client |
| `$(error)` | Translated error message |
| `$(trial)` | `yes` / `no` — trial access available |
| `$(link-login-only)` | Login URL without the original destination |
| `$(link-login)` | Login URL including the original destination |
| `$(link-logout)` | Logout URL |
| `$(link-status)` | Status URL |
| `$(link-orig)` | Originally requested URL |
| `$(link-orig-esc)` | URL-escaped original URL |
| `$(link-redirect)` | Post-login redirect URL |
| `$(link-advert)` | Advertisement URL |
| `$(mac)`, `$(mac-esc)` | Client MAC address (plain / escaped) |
| `$(ip)` | Client IP address |
| `$(chap-id)`, `$(chap-challenge)` | HTTP-CHAP values |
| `$(login-by)` | `trial`, `mac`, `cookie`, `http-chap`, … |
| `$(login-by-mac)` | `yes` / `no` — automatic MAC login |
| `$(uptime)` | Current session uptime |
| `$(session-time-left)` | Remaining session time |
| `$(bytes-in)`, `$(bytes-out)` | Raw upload / download counters |
| `$(bytes-in-nice)`, `$(bytes-out-nice)` | Human-readable counters |
| `$(refresh-timeout)`, `$(refresh-timeout-secs)` | Status refresh interval |
| `$(blocked)`, `$(advert-pending)` | Advertisement state |
| `$(popup)` | Open the status window after login |
| `$(http-status)`, `$(http-header)` | HTTP status/header directives in `rlogin.html` / `redirect.html` |

`$(bytes-in)` is traffic **from** the client (upload); `$(bytes-out)` is traffic
**to** the client (download). Conditionals use `$(if variable)`, `$(elif ...)`,
`$(else)` and `$(endif)`.

## Compatibility

- Targets **RouterOS 6.x and 7.x** hotspot servlets.
- Modern browsers: current Chrome, Edge, Firefox and Safari, including their captive
  portal mini-browsers.
- No Internet Explorer support (and no need for it).
- The only third-party JavaScript is RouterOS `md5.js` for HTTP-CHAP. Without
  JavaScript, PAP login still works; without CHAP, `doLogin()` is not rendered at all.
- If your hotspot runs on HTTPS, check the links RouterOS generates; some servlet
  variables historically return `http://` URLs. See the
  [hotspot customisation manual](https://manual.mikrotik.com/docs/authentication-authorization-accounting/hotspot-captive-portal/hotspot-customisation.md).

## Troubleshooting

**The old design still appears.**
Check `html-directory-override`, confirm the files are in that exact folder, and
hard-refresh / open a private window.

**CSS or JavaScript is missing (404).**
Upload the `css/`, `js/` and `img/` folders too, not just the HTML files.

**Login does nothing.**
If CHAP is enabled, `md5.js` must be in the HTML root and JavaScript must be enabled.
The `chap-missing` message in `errors.txt` covers this case.

**The theme toggle is missing.**
`js/app.js` did not load, or JavaScript is disabled. The page still works; the toggle
is an enhancement.

**The LV link shows a 404.**
Upload the `lv/` folder, or remove the `LV` link from `login.html`.

**iPhone zooms into the username field.**
Do not reduce the input font below 16 px. The zoom is Safari's response to small
form text.

**The advertisement/status window is blocked.**
Allow pop-ups for the hotspot address in the browser.

**Status page keeps refreshing.**
That is RouterOS's `refresh-timeout` setting; the meta refresh is intentional.

## Performance

| Asset | Size |
| --- | --- |
| `login.html` | 9.2 KB |
| `css/theme.css` | 27.4 KB |
| `js/app.js` | 4.0 KB |
| `js/theme.js` | 0.4 KB |
| `img/logo.svg` | 1.2 KB |
| `favicon.png` | 1.7 KB |
| **First load** | **≈44 KB** (51 KB with CHAP) |

Uncompressed, no external requests. The README screenshots are not part of the theme.

## Research notes

The design decisions, RouterOS template rules, captive-portal constraints and sources
are documented in [`docs/research.md`](docs/research.md).

## Credits & license

- Original template and concept: **Teguh Rianto** (2018).
- Hotspot documentation: [MikroTik RouterOS manual](https://manual.mikrotik.com/docs/authentication-authorization-accounting/hotspot-captive-portal/hotspot-customisation.md).
- Icons: hand-written inline SVG (no icon library).
- Fonts: system UI stack (no web fonts).
- License: [MIT](LICENSE).

Not affiliated with MikroTik. “RouterOS” and “MikroTik” are trademarks of MikroTik SIA.
