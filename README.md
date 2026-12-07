<div align="center">

<img src="screenshot/logo.webp" alt="Aurora" width="76">

# Aurora

### A professional, modern MikroTik Hotspot theme.

**Your guests see this page before they see the internet. Make it count.**

<p>
  <img alt="RouterOS 6.x / 7.x" src="https://img.shields.io/badge/RouterOS-6.x%20%2F%207.x-4059e8?style=flat-square">
  <img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-none-16a34a?style=flat-square">
  <img alt="First load ~44 KB" src="https://img.shields.io/badge/first%20load-~44%20KB-0e7490?style=flat-square">
  <img alt="Light and dark" src="https://img.shields.io/badge/theme-light%20%2B%20dark-2563eb?style=flat-square">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-0f172a?style=flat-square"></a>
</p>

<img src="screenshot/showcase.webp" alt="Aurora hotspot login page on desktop and mobile" width="100%">

[Quick start](#quick-start) · [Screens](#screens) · [Make it yours](#make-it-yours) · [Reference](#reference)

</div>

---

## The first impression your Wi-Fi deserves

Most captive portals are an afterthought: a white card, a default input, a background photo that takes three seconds to load on hotel Wi-Fi.

Aurora treats the hotspot as part of your brand. It is a **professional, modern guest Wi-Fi experience for MikroTik RouterOS** — designed for the phone first, fast enough for a captive portal, and simple enough to deploy with Winbox and no build step.

Built for hotels, cafés, co-working spaces, offices and campuses — anywhere the Wi-Fi login is part of the guest experience.

No Bootstrap. No jQuery. No CDN. No Google Fonts. Every asset is served by the router, which is exactly what a guest needs before they have internet access.

## What makes it feel professional

- **Designed, not assembled.** A split-panel layout, confident typography, restrained motion and a custom monogram logo — not a Bootstrap card with default buttons.
- **Built for the phone first.** 16 px inputs, 54 px primary buttons, one-column mobile layout, safe-area insets, and no iOS zoom-on-focus.
- **Light and dark, done properly.** Follows the guest's operating system, remembers their choice, and applies the theme before the first paint.
- **Accessible where it matters.** Real labels, visible focus rings, ARIA labels on icon buttons, reduced-motion support, and high-contrast text.
- **RouterOS-native.** HTTP-CHAP, trial access, error messages, advertisements, MAC login, WISPA redirects and per-language folders are preserved.
- **Light enough to load on hotel Wi-Fi.** About **44 KB** for the whole login experience; roughly **51 KB** with CHAP. No external requests.

## Screens

Every page in the guest journey is designed — not just the login.

| Desktop · light | Desktop · dark |
| --- | --- |
| ![Login page, light theme](screenshot/login-light.webp) | ![Login page, dark theme](screenshot/login-dark.webp) |

| Session overview | Signed out |
| --- | --- |
| ![Session overview](screenshot/status-light.webp) | ![Signed out](screenshot/logout-light.webp) |

| Connected | Error |
| --- | --- |
| ![Connected](screenshot/connected.webp) | ![Error](screenshot/error.webp) |

| Mobile · login | Mobile · session |
| --- | --- |
| <img src="screenshot/login-mobile.webp" alt="Mobile login" width="280"> | <img src="screenshot/status-mobile.webp" alt="Mobile session" width="280"> |

The same layout is available in Indonesian, with its own translated error messages:

<img src="screenshot/login-id-mobile.webp" alt="Indonesian mobile login" width="280">

## Built for RouterOS, not just browsers

Aurora is a page set for the RouterOS hotspot servlet. It keeps the flows that actually make a hotspot work.

| Feature | What Aurora does |
| --- | --- |
| **HTTP-CHAP** | Hidden `sendin` form, `md5.js`, and `doLogin()` — rendered only when `$(chap-id)` exists |
| **Trial access** | A friendly trial callout driven by `$(trial)` |
| **Errors** | Human-readable `errors.txt` in English and Indonesian, shown in a proper alert |
| **Advertisements** | `radvert.html`, blocked/pending states, and a manual fallback link |
| **MAC login** | Hides the logout action and explains the automatic session |
| **Session stats** | IP, MAC, uptime, time left, data used, and a proportional traffic bar |
| **Multi-language** | English + Indonesian, switchable with `target`, with per-folder `errors.txt` |
| **WISPA / redirects** | `xml/` replies and the byte-0 `http-status` / `http-header` directives preserved |

## Fast by design

The old theme loaded Bootstrap, jQuery, Popper, Tether and an 803 KB background photo. Aurora ships a hand-written design system instead.

|  | Legacy | Aurora |
| --- | --- | --- |
| CSS | Bootstrap 4 + theme, ≈154 KB | 27.4 KB custom |
| JavaScript | jQuery + Popper + Tether + Bootstrap, ≈177 KB | 4.4 KB vanilla |
| Background | 803 KB JPEG | Pure CSS gradient |
| Logo | 56 KB PNG | 1.2 KB SVG |
| Theme | Fixed light | System light/dark + toggle |
| **First load** | **≈1.2 MB** | **≈44 KB** (≈51 KB with CHAP) |

The theme makes no external requests: every font, image and script is served by the router. The README screenshots and badges are documentation only.

## Quick start

Three steps. No build step, no package manager, no Sass.

1. **Upload the contents** of this repository to a folder on the router, for example
   `aurora`. Include `css/`, `js/`, `img/`, `xml/`, `id/` and `md5.js`.
2. **Point the hotspot profile at it:**

   ```routeros
   /ip hotspot profile set [find] html-directory-override=aurora
   ```

3. **Reload the hotspot page** in a private window so the old CSS is not cached.

Do **not** upload `docs/`, `screenshot/`, `README.md`, `CHANGELOG.md`, `LICENSE`,
`.git`, `.github` or `.gitignore` — they are documentation only and waste router storage.

Keep `md5.js` in the root of the HTML directory; the login page loads it only when
RouterOS enables HTTP-CHAP.

## Make it yours

### Logo

<img src="screenshot/logo.webp" alt="Aurora monogram" width="88">

Replace `img/logo.svg` with your own square mark. The supplied logo is a 64 × 64 SVG
monogram displayed at 64 px (56 px on phones). For a raster replacement, export at
2×/3× (for example 192 × 192 px), keep a square aspect ratio, and update the
`width`/`height` attributes in the pages if needed.

### Network name

The name comes from RouterOS:

```routeros
/system identity set name="Aurora Guest Network"
```

It appears through `$(identity)` in the eyebrow text, headings and page titles.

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

The dark theme is the next block, `:root[data-theme="dark"]`. Keep the button gradient
dark enough for white text, or change the button text color.

### Background photo

The default background is pure CSS. To use a photo, put it in `img/` and add:

```css
:root {
  --bg-photo: url("../img/bg.jpg");
}
```

Compress it first — every guest downloads it. Keep it under ~150 KB.

### Wording

Edit the HTML directly. Common adaptations:

- `Username` → `Room number` or `Voucher code`
- `Password` → `Surname` or `PIN`
- `Connect to internet` → `Get online`

Leave every `$(...)` expression untouched; RouterOS replaces it on the server.

### Language

English is the root page set; Indonesian is in `id/`. If you need another language:

1. Copy `id/` to a new folder, for example `xx/`, and translate the text.
2. Set `lang="xx"` on `<html>` and keep the `../` asset paths.
3. Add a link on the login page:
   `$(link-login-only)?dst=$(link-orig-esc)&amp;target=xx`
4. Translate `errors.txt` in that folder.
5. Add the control labels to `LABELS` in `js/app.js`.

To remove Indonesian, delete `id/` and the `ID` link in `login.html`.

### HTTP-CHAP

CHAP is handled by the hidden `sendin` form and `md5.js`. If `$(chap-id)` is present,
the login form posts `hexMD5(chap-id + password + chap-challenge)` instead of the plain
password. Do not rename the `login` or `sendin` forms without updating `doLogin()`.

## Reference

<details>
<summary><strong>File map</strong></summary>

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
├── errors.txt              Guest-facing error messages
├── md5.js                  RouterOS HTTP-CHAP helper (required)
├── favicon.png
├── css/theme.css           Design system (tokens, light/dark, responsive)
├── js/theme.js             Applies the saved theme before first paint
├── js/app.js               Theme toggle, password reveal, traffic bar
├── img/logo.svg            Replace with your logo
├── xml/                    WISPA XML replies (protocol, do not restyle)
├── id/                     Complete Indonesian page set
├── docs/research.md        Research notes and sources
└── screenshot/             README images only — do not upload
```

</details>

<details>
<summary><strong>RouterOS variables used</strong></summary>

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
| `$(login-by)` | Authentication method |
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
**to** the client (download). Conditionals use `$(if ...)`, `$(elif ...)`, `$(else)`
and `$(endif)`.

</details>

<details>
<summary><strong>Compatibility</strong></summary>

- Targets **RouterOS 6.x and 7.x** hotspot servlets.
- Modern browsers, including the captive portal mini-browsers on iOS and Android.
- No Internet Explorer support.
- The only third-party JavaScript is RouterOS `md5.js` for HTTP-CHAP. Without
  JavaScript, PAP login still works; without CHAP, `doLogin()` is not rendered.
- If your hotspot runs on HTTPS, check the links RouterOS generates; some servlet
  variables historically return `http://` URLs. See the
  [hotspot customisation manual](https://manual.mikrotik.com/docs/authentication-authorization-accounting/hotspot-captive-portal/hotspot-customisation.md).
- Not tested on every RouterOS build; stage it on a test hotspot before production.

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

**The old design still appears.**
Check `html-directory-override`, confirm the files are in that exact folder, and
hard-refresh or open a private window.

**CSS or JavaScript is missing (404).**
Upload the `css/`, `js/` and `img/` folders too, not just the HTML files.

**Login does nothing.**
If CHAP is enabled, `md5.js` must be in the HTML root and JavaScript must be enabled.
The `chap-missing` message covers this case.

**The theme toggle is missing.**
`js/app.js` did not load, or JavaScript is disabled. The page still works; the toggle
is an enhancement.

**The ID link shows a 404.**
Upload the `id/` folder, or remove the `ID` link from `login.html`.

**iPhone zooms into the username field.**
Do not reduce the input font below 16 px.

**The advertisement/status window is blocked.**
Allow pop-ups for the hotspot address.

**The status page keeps refreshing.**
That is RouterOS's `refresh-timeout` setting; the meta refresh is intentional.

</details>

## FAQ

**Do I need Node, Sass or a build step?**
No. The theme is plain HTML, CSS and vanilla JavaScript. Edit it and upload it.

**Does it work with RouterOS 6 and 7?**
Yes — the template uses the standard hotspot servlet variables and CHAP flow.

**Will it work on iPhone?**
Yes. It is designed for captive-portal mini-browsers: 16 px inputs, large touch
targets, one column, and local assets only. CHAP requires JavaScript, as it does in
any RouterOS theme.

**Can I use my own logo and colors?**
Yes. Replace `img/logo.svg` and edit the CSS custom properties. See
[Make it yours](#make-it-yours).

**Why not Bootstrap?**
Bootstrap is larger than this entire theme. A captive portal needs a form, a few
cards and a button; hand-written CSS keeps the payload small and the design coherent.

**Is it free?**
Yes, MIT licensed.

## Credits & license

- Original template and concept: **Teguh Rianto** (2018).
- Hotspot documentation: [MikroTik RouterOS manual](https://manual.mikrotik.com/docs/authentication-authorization-accounting/hotspot-captive-portal/hotspot-customisation.md).
- Research notes and sources: [docs/research.md](docs/research.md).
- Icons: hand-written inline SVG. Fonts: system UI stack.
- License: [MIT](LICENSE).
- Legacy Bootstrap 4 version: [teguhrianto/responsive-mikrotik-template-bootstrap4](https://github.com/teguhrianto/responsive-mikrotik-template-bootstrap4).

Not affiliated with MikroTik. “RouterOS” and “MikroTik” are trademarks of MikroTik SIA.
