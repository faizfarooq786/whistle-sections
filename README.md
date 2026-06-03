# Whistle — Landing Page Sections

Three sections from the Whistle (clear aligners) landing page, recreated from
the provided Figma frame as React functional components and wired up to dynamic
data.

Built with **React + TypeScript + Vite**. All styling is hand-written using
**CSS Modules** — no UI libraries.

## Sections built (Task A)

| # | Section | Highlights |
|---|---------|-----------|
| 1 | **Hero** | Navbar, offer banner, headline + image, and an interactive "Book a Free Scan" lead form (Yes/No toggle + validated inputs). |
| 2 | **Results You'll Love** | Before/After case cards (concern + treatment duration). Becomes a horizontal-scroll carousel on mobile, matching the Figma mobile frame. |
| 3 | **Happy Smilers!** | "Happy-monial" cards rendered from live API data, with a hover/focus interaction. |
| 4 | **Got Questions? We've got answers** | FAQ **accordion** — the main interaction. |

> The brief asks for any 3 frames; a 4th (Hero) is included to make the page feel complete.

## Dynamic data (Task B)

Each section manages its own fetch lifecycle directly with `useState` +
`useEffect` + `fetch`: it shows a **loading spinner**, renders the content on
success, and shows a **friendly error state with a "Try again" button** if the
request fails (in-flight requests are ignored on unmount via a cleanup flag).

**API used: [JSONPlaceholder](https://jsonplaceholder.typicode.com).**

- **Happy Smilers → `/users`** (live public API). Each user becomes a
  happy-customer card; the name and city are real API data.
- **Results → `/users`** (live public API). The fetched records drive the list
  of before/after case cards.
- **FAQ → local JSON** (`public/data/faqs.json`), loaded with the same
  `fetch` pattern. The aligner-specific FAQ content doesn't map to any of the
  suggested public APIs, so — as the brief explicitly permits — local mock data
  is used so the questions match the design exactly.

Images use `pravatar.cc` / placeholder URLs sized to the Figma, as the brief
suggests.

## Interaction (Task C)

- **FAQ accordion** (primary): clicking a question expands its answer and
  collapses any other open one. The `+` icon animates into a `−`, the row turns
  the brand purple, and it's keyboard-accessible (`aria-expanded` /
  `aria-controls`).
- **Happy Smilers card hover/focus** (secondary): the card lifts and the photo
  zooms slightly — consistent with the design's visual language.
- **Hero lead form** (secondary): a Yes/No radio toggle and controlled inputs;
  the submit button stays disabled until the name, number and consent are filled,
  then shows a confirmation message.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default <http://localhost:5173>).

Other scripts:

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
```

> Requires **Node 18+** (developed on Node 24).

## Approach

I sampled exact colours, spacing and typography from the Figma frame and
recreated each section with semantic HTML and CSS Modules, mobile-first and
responsive (the card rows collapse to horizontal-scroll carousels on small
screens, matching the Figma mobile view). Each component handles its own data
fetching with `useState` + `useEffect`, sharing two small presentational
components (`Loader` and `ErrorState`) for consistent loading and error states.

## Project structure

```
public/
  data/faqs.json        # local FAQ content (doesn't map to a public API)
src/
  components/
    common/             # Loader + ErrorState (shared)
    HeroSection/        # navbar, banner, headline + lead form
    ResultsSection/     # fetches JSONPlaceholder /users
    HappySmilers/       # fetches JSONPlaceholder /users
    FaqSection/         # fetches local faqs.json, accordion interaction
  App.tsx
  index.css             # global reset + design tokens (colours, spacing)
```
