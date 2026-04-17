# Profile Card Component

A clean, accessible, responsive Profile Card built with semantic HTML, modern CSS, and vanilla JavaScript. Built as part of the HNG Internship Stage 1 task.

## Live Demo

Open `index.html` in any browser — no build tools or installations required.

## Project Structure

```
profile-card/
├── index.html    # Markup and structure
├── style.css     # Styling and responsive layout
├── script.js     # Epoch time logic
└── README.md     # Project documentation
```

## Features

- ✅ Avatar image with meaningful alt text
- ✅ Name and biography
- ✅ Live epoch time in milliseconds (updates every 1 second)
- ✅ Social links (Twitter, LinkedIn, GitHub) — open in new tab
- ✅ Hobbies list
- ✅ Dislikes list
- ✅ Fully accessible (WCAG AA compliant)
- ✅ Responsive from 320px to 1200px

## Data Test IDs

All required `data-testid` attributes are present for automated testing:

| Element | `data-testid` |
|---|---|
| Profile card root | `test-profile-card` |
| User name | `test-user-name` |
| User bio | `test-user-bio` |
| Epoch time | `test-user-time` |
| Avatar image | `test-user-avatar` |
| Social links container | `test-user-social-links` |
| Twitter link | `test-user-social-twitter` |
| LinkedIn link | `test-user-social-linkedin` |
| GitHub link | `test-user-social-github` |
| Hobbies list | `test-user-hobbies` |
| Dislikes list | `test-user-dislikes` |

## Accessibility

- Avatar has descriptive `alt` text
- All links have `aria-label` indicating they open in a new tab
- Epoch time uses `aria-live="polite"` so screen readers are notified of updates
- Sections are labelled with `aria-labelledby` pointing to their headings
- Full keyboard navigation: **Tab** through all links with visible focus rings
- WCAG AA color contrast on all text

## Semantic HTML

| Element | Tag used |
|---|---|
| Card root | `<article>` |
| Name | `<h2>` inside `<header>` |
| Bio | `<p>` |
| Avatar | `<figure>` + `<img>` + `<figcaption>` |
| Epoch time | `<output>` with `aria-live` |
| Social links | `<nav>` + `<ul>` + `<li>` + `<a>` |
| Hobbies / Dislikes | `<section>` + `<ul>` + `<li>` |

## Epoch Time

The `test-user-time` element displays `Date.now()` — the number of milliseconds elapsed since January 1, 1970 (Unix epoch). It refreshes every **1000ms** via `setInterval`.

## Responsive Layout

| Breakpoint | Layout |
|---|---|
| Mobile (< 640px) | Avatar + time stacked on top, content below |
| Tablet / Desktop (≥ 640px) | Avatar column on left, content on right |
| Hobbies/Dislikes (< 480px) | Stacked vertically |
| Hobbies/Dislikes (≥ 480px) | Side-by-side grid |

## Social Links

All social links use:
- `target="_blank"` — opens in a new tab
- `rel="noopener noreferrer"` — security best practice

## Tech Stack

- HTML5 (semantic)
- CSS3 (Flexbox, Grid, CSS Variables, Media Queries)
- Vanilla JavaScript (no frameworks or dependencies)

## Author

**Oduwole Damilare**  
Frontend Developer | Founder of LawPedia & Anonyx
