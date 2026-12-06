# Carl Masters · Portfolio

**Live site: [carlmasters.com](https://carlmasters.com)**

I'm Carl Masters, a cybersecurity student at Temple University Japan in Tokyo and a U.S. Marine Corps veteran. This is my personal portfolio: my projects, the hackathons and events I've taken part in, my resume and certifications, and articles I've written on security and digital privacy.

I built the site in vanilla HTML, CSS, and JavaScript, with no framework, no build step, and no tracking.

---

## What's on the site

The main page is a single scrolling page with seven sections:

| # | Section | What's there |
|---|---|---|
| 01 | **About** | A short bio, an `about_me.py` code card, and three animated counters (projects, languages, hackathons). Click a counter for the full list. |
| 02 | **Skills** | My languages, platforms and APIs, systems, and security background. Click a category for details on each skill. |
| 03 | **Projects** | A timeline of what I've built, newest first, with live links, GitHub repos, and clickable tech tags. |
| 04 | **Background** | My education and Marine Corps service, plus a timeline of the hackathons, conferences, and tech events I've attended in Tokyo and beyond. |
| 05 | **Credentials** | An in-page viewer for my resume with a download button, and a grid of my certifications. |
| 06 | **Blog** | Four articles I've written: digital privacy, everyday cybersecurity, running AI models locally, and writing a resume that works anywhere. |
| 07 | **Contact** | A contact form, my GitHub and LinkedIn, and a live Tokyo clock. |

Each article is its own page with a comment section.

**Easter egg:** type `hello` anywhere on the page, or click **Open Terminal** in the hero, to boot a fake terminal. Try `help`.

---

## Architecture

### Stack

| Layer | What I used |
|---|---|
| Markup, styles, behavior | Vanilla HTML, CSS, and JavaScript (no framework, no bundler) |
| Fonts | Inter, Space Grotesk, JetBrains Mono (Google Fonts) |
| Resume and certificate viewer | [pdf.js](https://mozilla.github.io/pdf.js/) 3.11.174 from cdnjs, pinned with an SRI hash |
| Contact form | [Formspree](https://formspree.io) |
| Article comments | [Supabase](https://supabase.com) (Postgres), via the pinned `supabase-js` UMD build |
| Hosting | [Cloudflare Pages](https://pages.cloudflare.com) |

### Hosting

I deploy the site on [Cloudflare Pages](https://pages.cloudflare.com) at [carlmasters.com](https://carlmasters.com). The repository root *is* the site: there's no build step, so what's in `main` is exactly what gets served.

### How I put it together

- **One stylesheet, one script.** `styles.css` holds every style for every page, built on CSS custom properties (the green-on-black palette, type scale, radii, and motion timings all live in `:root`). `script.js` runs the main page and is also loaded by the article pages, where the parts that need main-page elements simply do nothing.
- **Data-driven content.** I keep the site's data as plain arrays at the top of `script.js`: `projects`, `languages`, `hackathons`, `certs`, and the skill and tag descriptions. The About counter drill-downs, the certification grid, and the terminal's `projects` and `hackathons` commands all read from these, so when I add an entry it shows up everywhere at once.
- **One modal for everything.** A single accessible dialog serves every pop-up on the site (counter lists, skill details, tag definitions, certificates). It traps focus, closes on Escape or an outside click, and returns focus to whatever opened it.
- **Scroll-driven motion.** An `IntersectionObserver` reveals sections as they scroll in and draws each timeline's spine, popping its dots in sequence. Around that I added a matrix-rain canvas background (throttled to about 20 fps and paused when the tab is hidden), a text-scramble effect on my name, a typing animation, a scroll progress bar, and a custom cursor on desktop.
- **Resume viewer.** pdf.js renders my resume onto a canvas at the device's pixel ratio, with page controls. If it fails or stalls for 20 seconds, it falls back to the download button instead of spinning forever.
- **Comments.** Each article loads its comments from a Supabase `comments` table keyed by the article's slug. Anyone can read and post, enforced with row-level security policies, and a hidden honeypot field filters out simple bots.

### Security and privacy

This is a cybersecurity portfolio, so I try to practice what I preach:

- **Strict Content Security Policy** on every page. The main page allows scripts only from itself and cdnjs, and has no inline scripts at all. Network requests can only go to the site itself and Formspree (or Supabase, on article pages). Framing and plugins are blocked entirely.
- **Pinned, integrity-checked dependencies.** Every third-party script loads at an exact version with a Subresource Integrity hash, so the browser refuses a tampered CDN file.
- **No analytics, trackers, or cookies.** I don't collect anything about who visits.
- **Public keys only.** The only key in the code is Supabase's public `anon` key, which is designed to be exposed. What it can do is limited by the database's row-level security.

### Accessibility

- All animation respects `prefers-reduced-motion`: the rain, scramble, typing, cursor, counters, and reveals switch off and the content is shown as-is.
- Interactive cards and tag pills are real buttons or keyboard-focusable, and work with Enter and Space.
- Counter values are written into the HTML, so the numbers are correct even without JavaScript.
- The layout is responsive down to phone width, with a full-screen menu on small screens.

---

## Project structure

```
.
├── index.html                  # The main single-page portfolio
├── styles.css                  # All styles, for every page
├── script.js                   # Site data + all interactive behavior
├── article-privacy.html        # Blog articles, each with Supabase comments
├── article-cybersecurity.html
├── article-local-ai.html
├── article-resume.html
├── carl_masters_resume.pdf     # My resume, shown in the viewer and offered for download
├── resume-embed.html           # Standalone resume embed
├── certs/                      # Certificate files shown in the certification grid
├── icons/                      # Skill and tool logos (WebP) used in the modals
├── favicon.svg
└── PORTFOLIO_REFERENCE.md      # My detailed maintenance notes
```

---

## Contact

- **Website:** [carlmasters.com](https://carlmasters.com)
- **Email:** [carl.masters.professional@protonmail.com](mailto:carl.masters.professional@protonmail.com)
- **GitHub:** [@carlmasters02](https://github.com/carlmasters02)
- **LinkedIn:** [Carl Masters](https://www.linkedin.com/in/carl-masters-724951297)

---

© 2026 Carl Masters. All rights reserved. I've made the code public so you can see how the site works, but please don't republish the content or design as your own.
