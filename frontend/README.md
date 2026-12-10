# NTECH — portfolio website

The public-facing marketing site for NTECH, a technology training and career
development platform focused on practical skill-building, project work,
mentorship, and career preparation.

## Running it

```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run preview  # serve the production build
```

React 18, Vite, Tailwind CSS, JavaScript throughout. No TypeScript, no router
dependency, no animation library.

## Architecture

Feature-based. Everything specific to the portfolio lives under
`src/features/portfolio/` and is reached through that folder's `index.js`.
Anything genuinely shared lives at the top level.

```text
src/
├── app/
│   ├── App.jsx                 renders the current route
│   └── routes.jsx              route table (one public route for now)
│
├── features/
│   └── portfolio/
│       ├── components/         one folder per section
│       │   ├── Navbar/         (also holds BrandMark)
│       │   ├── Hero/
│       │   ├── TrustSection/
│       │   ├── Offerings/
│       │   ├── FeaturedCourses/   (CourseCard, CourseGlyph)
│       │   ├── LearningExperience/
│       │   ├── WhyPlatform/
│       │   ├── Projects/          (ProjectVisual)
│       │   ├── Testimonials/
│       │   ├── FinalCTA/
│       │   └── Footer/
│       ├── pages/
│       │   └── PortfolioPage.jsx  composition only
│       ├── data/
│       │   └── portfolioData.js   all copy and content
│       └── index.js               the feature's public surface
│
├── components/ui/              Button, Container, Section,
│                               SectionHeading, Badge, Reveal
├── styles/
│   ├── theme.css               colour, layout, radius, motion tokens
│   ├── typography.css          type tokens and the fluid scale
│   └── globals.css             reset, base styles, motion utilities
└── main.jsx
```

Adding a feature later means adding `src/features/<name>/`, exporting its page
from that folder's `index.js`, and adding a line to `routes.jsx`. Nothing in
`features/portfolio/` needs to move.

## Changing the design

Every design decision is a CSS custom property. `tailwind.config.js` consumes
those properties rather than redeclaring them, so a token change updates the
Tailwind utilities and any raw CSS at the same time.

**Colour** — `src/styles/theme.css`. The four brand colours are declared once
at the top:

```css
--color-lime:  #dcf08d;
--color-blue:  #8dcdf0;
--color-white: #ffffff;
--color-black: #000000;
```

Semantic roles (`--color-primary`, `--color-secondary`, `--color-background`,
`--color-foreground`) point at those, and the tinted surfaces are derived from
them with `color-mix`. Changing `--color-lime` re-tints every lime surface on
the site, including the course cards and the closing CTA.

Note that Tailwind cannot apply an opacity modifier to a bare `var()` colour —
`bg-primary/50` silently compiles to nothing. Use the derived tint tokens
(`bg-primary-tint`, `bg-secondary-wash`, and so on) instead of alpha
modifiers, and add a new derived token if you need another step.

**Typography** — `src/styles/typography.css`. Two families, loaded in
`index.html`:

```css
--font-display: 'Bricolage Grotesque', ...;   /* display and headings */
--font-body:    'Instrument Sans', ...;       /* body copy */
```

The scale (`--text-display` down to `--text-caption`) is fluid via `clamp()`.
Named utilities `.type-display`, `.type-h1`…`.type-caption` apply each step.

**Content** — `src/features/portfolio/data/portfolioData.js`. Courses,
projects, testimonials, stats, navigation and footer links all live there.
Components read from it and hold no content inline, so this file is the seam
where a CMS or API response drops in later.

## Motion

Deliberately restrained. There is one orchestrated load sequence in the hero
(a short stagger plus a lime underline that draws itself once), and one
scroll-triggered fade on section openings. Cards and rows animate only in
response to hover or focus.

The `Reveal` component applies its hiding class from JavaScript, before paint,
and only to elements below the fold. If scripts fail, `IntersectionObserver`
is unavailable, or the visitor prefers reduced motion, nothing is ever hidden.
`prefers-reduced-motion: reduce` additionally collapses every transition and
animation and disables smooth scrolling.

## Accessibility

- Skip link as the first focusable element
- Semantic landmarks, one `h1`, and headings in order
- Visible focus rings on keyboard focus only
- Mobile menu traps Tab, closes on Escape, restores focus to its toggle, and
  locks body scroll while open
- Decorative SVG is `aria-hidden`; the hero seat grid exposes its count as an
  image label
- Course and project metadata use `<dl>` so label/value pairs are related

## Verified

Production build runs clean with no warnings. Checked in headless Chromium at
1440px, 1024px and 390px: no horizontal overflow at any width, no console or
page errors, anchor navigation clears the fixed header, and reduced-motion
mode leaves no element at zero opacity.

## Scope

This phase is the public website only. There is no authentication, student
portal, enrolment, dashboard, payment, backend or API integration, by design.
