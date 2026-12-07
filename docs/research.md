# MikroTik Hotspot template research

Notes collected before rewriting the theme. They explain **why** Aurora looks and
behaves the way it does, and which RouterOS rules must not be broken when editing it.

## 1. How RouterOS serves a hotspot theme

A hotspot profile points at an HTML directory:

```routeros
/ip hotspot profile set [find] html-directory-override=aurora
```

- `html-directory` is the default directory name (usually `hotspot`).
- `html-directory-override` points at a custom directory. If it is missing or the
  folder disappears, RouterOS falls back to `html-directory`.
- Every `.html`, `.htm` and `.txt` file under that directory is processed: the router
  replaces `$(variable)` and `$(if ...)` blocks **before** sending the page to the
  browser. These are not JavaScript variables.
- There is no server-side include, build step, or package manager on the router. The
  directory must contain plain, ready-to-serve files.

Source: [Hotspot customisation — RouterOS manual](https://manual.mikrotik.com/docs/authentication-authorization-accounting/hotspot-captive-portal/hotspot-customisation.md).

## 2. Servlet pages and when they are shown

| File | Shown when |
| --- | --- |
| `login.html` | Client is not logged in and requests `/login` |
| `alogin.html` | Login succeeded; usually redirects to the original URL |
| `status.html` | Logged-in client requests `/status` |
| `logout.html` | Logged-in client logs out |
| `error.html` | Fatal hotspot errors |
| `rlogin.html` | Unauthenticated client requests another host |
| `redirect.html` | Generic redirect fallback |
| `radvert.html` | Advertisement is due |
| `rstatus.html`, `flogin.html`, `fstatus.html`, `flogout.html` | Optional variants not required by this theme |
| `md5.js` | HTTP-CHAP helper, loaded only when CHAP is enabled |

The theme keeps the main pages plus `rlogin.html`, `redirect.html` and `radvert.html`.
`xml/` contains WISPA protocol replies and is intentionally left as machine-readable
XML inside an HTML comment.

## 3. Variables, conditionals and escaping

- Syntax: `$(variable)`.
- Conditionals: `$(if variable)`, `$(elif variable == 'value')`, `$(else)`, `$(endif)`.
- `$(if variable)` is true when the value is a non-empty string.
- Some variables only make sense on the login page: `error`, `error-orig`,
  `chap-id`, `chap-challenge`, `popup`.
- Traffic counters (`bytes-*`) are only meaningful on the status page.
- Variable values are inserted raw. For URLs, use the escaped variants
  (`$(link-orig-esc)`, `$(mac-esc)`) to avoid breaking the query string.
- Variables are valid in HTML, inline JavaScript, and `errors.txt`.

Full reference:
[Hotspot customisation — Variables](https://help.mikrotik.com/docs/spaces/ROS/pages/87162881/Hotspot+customisation).

## 4. HTTP-CHAP

When the profile allows CHAP, RouterOS provides `$(chap-id)` and `$(chap-challenge)`.
The browser must compute:

```
hexMD5(chap-id + password + chap-challenge)
```

and post it as `password` to `$(link-login-only)`. The conventional implementation is
a hidden form named `sendin` plus a `doLogin()` function that uses `md5.js`. The theme
keeps that flow intact, and only renders it when `$(chap-id)` is present.

Consequences for editors:

- Do not rename the `login` or `sendin` forms without updating `doLogin()`.
- Do not remove `md5.js`; it is required for CHAP.
- Without JavaScript, CHAP cannot work. RouterOS reports `chap-missing`, which the
  theme's `errors.txt` explains to the guest.

## 5. Errors and localization

- `errors.txt` maps error keys to guest-facing messages and supports `$(ip)`,
  `$(username)` and `$(error-orig)`.
- A language folder can contain its own `errors.txt`; RouterOS uses the one in the
  active directory.
- Multi-language page sets are subdirectories. The `target` query parameter selects
  one: `?target=lv`. All `$(link-...)` variables then keep the active directory, so
  links stay inside the selected language.
- Fallback: if a file is missing in the subdirectory, RouterOS uses the root file.

## 6. Redirect and header pages

`rlogin.html` and `redirect.html` start with special directives:

```
$(if http-status == 302)Hotspot login required$(endif)
$(if http-header == "Location")$(link-redirect)$(endif)
```

Although they look like conditions, these **set** the HTTP status and `Location`
header. They must be the first bytes of the file, before the doctype. The WISPA XML
block in `rlogin.html` is preserved for WISPA-capable devices.

## 7. Captive-portal browser constraints

Phones often open the login page in a restricted captive-network browser (for example
iOS Captive Network Assistant), not in the full browser. Practical rules:

- **Everything must be local.** A CDN, Google Font, analytics script or remote image
  will not load before authentication unless its host is in the walled garden.
- **Keep the payload small.** Aim well under 300 KB; the legacy theme's first load was
  about 1.2 MB including an 803 KB background photo.
- **Avoid heavy frameworks.** Bootstrap/jQuery add hundreds of kilobytes for a page
  that is a form and a few cards.
- **Mobile first.** One column, 16 px form text (smaller triggers iOS input zoom),
  buttons around 44–54 px, no horizontal scrolling.
- **Avoid depending on popups.** RouterOS uses popups for status/advertisement; the
  theme keeps them but also provides manual links because browsers may block them.
- **No service worker or PWA assumptions.** The portal is ephemeral and served from
  the router.
- **Do not rely on modern CSS for correctness.** Use layout that degrades gracefully;
  the theme uses CSS Grid with a single-column fallback and system fonts.

Useful field notes:
[iberry — MikroTik Hotspot login page design](https://iberrywifi.com/mikrotik-hotspot-login-page),
[myTheme-v3](https://github.com/hpy-git/myTheme-v3).

## 8. Why Aurora uses no framework

The old template loaded Bootstrap 4 (153 KB CSS), jQuery (85 KB), Popper, Tether and
Bootstrap JS, then a 803 KB photo. That is roughly 1.2 MB before the login form is
usable.

A hotspot page uses a handful of components: a card, a form, inputs, buttons, badges,
stat cards and a traffic bar. Hand-written CSS is smaller, has no dependency updates,
and can be designed around captive-portal constraints. Aurora's first load is roughly
44 KB with no external requests. The trade-off is that there are no Bootstrap utility
classes; customization happens through CSS custom properties at the top of
`css/theme.css`.

## 9. Accessibility decisions

- Visible `<label>` for every input; placeholders are hints, not labels.
- 16 px inputs to prevent iOS zoom; 54 px primary button.
- `:focus-visible` rings and a visible skip link.
- `aria-label` on icon-only theme/password buttons, localized in `js/app.js`.
- Error messages use `role="alert"`.
- `prefers-reduced-motion` disables animations.
- Dark mode follows the OS but can be overridden; the theme is applied before first
  paint by `js/theme.js` to avoid a flash.
- Contrast checked for small text and button gradients; the primary gradient is
  deliberately deep blue → teal so white text remains readable.

## 10. Compatibility caveats

- The template targets RouterOS 6.x and 7.x. It uses standard servlet variables only.
- Some RouterOS versions return `http://` URLs in link variables even when the page is
  served over HTTPS. Check links if your hotspot uses HTTPS.
- iOS Captive Network Assistant has historically been sensitive to its user-agent and
  to "Success" pages. This theme does **not** special-case `CaptiveNetworkSupport`;
  that hack can hide the portal from real users if the user-agent detection is wrong.
  Test on the iOS versions you support.
- The status page uses a meta refresh controlled by `refresh-timeout`; this is
  intentional and can look like a reload loop if the timeout is very short.

## 11. Verification performed for this rewrite

- Rendered every page locally with sample values for the RouterOS variables.
- Screenshotted desktop (1440 × 1000) and mobile (390 × 844) in light and dark themes
  with Puppeteer; verified `document.scrollWidth === window.innerWidth` (no horizontal
  overflow).
- Tested conditional states: error, trial, HTTP-CHAP, blocked advertisement,
  advertisement pending, MAC login, and the post-login status popup.
- Verified the CHAP hash: `hexMD5(chap-id + password + chap-challenge)` matched Node's
  `crypto.createHash('md5')` for the same inputs.
- Validated the rendered HTML with `html-validate`; remaining reports were trailing
  whitespace left by RouterOS conditionals and the intentional status meta refresh.
- Checked small-text contrast against WCAG AA.
- Not tested on a physical RouterOS device; upload to a staging hotspot before
  replacing a production theme.

## 12. Sources

- [MikroTik RouterOS manual — Hotspot customisation](https://manual.mikrotik.com/docs/authentication-authorization-accounting/hotspot-captive-portal/hotspot-customisation.md)
- [MikroTik documentation — Hotspot customisation (older site)](https://help.mikrotik.com/docs/spaces/ROS/pages/87162881/Hotspot+customisation)
- [iberry — MikroTik Hotspot Login Page: Templates, Variables and Design](https://iberrywifi.com/mikrotik-hotspot-login-page)
- [hpy-git/myTheme-v3 — modern hotspot theme](https://github.com/hpy-git/myTheme-v3)
- [teguhrianto/responsive-mikrotik-template-bootstrap4 — legacy Bootstrap 4 version](https://github.com/teguhrianto/responsive-mikrotik-template-bootstrap4)
