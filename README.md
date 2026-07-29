# ACPL Landing Page

A pixel-focused, fully responsive recreation of the ACPL cybersecurity landing page,
built with React and Tailwind CSS.

**Live demo:** [https://acpl-assignment.vercel.app/](https://acpl-assignment.vercel.app/)

**Source code:** [https://github.com/guptaalka1/acpl_assignment](https://github.com/guptaalka1/acpl_assignment)

## Tech stack

| Layer         | Choice                                          |
| ------------- | ----------------------------------------------- |
| Framework     | React 19                                        |
| Build tool    | Vite 8                                          |
| Styling       | Tailwind CSS 4 (via the `@tailwindcss/vite` plugin) |
| Routing       | React Router 7 (`react-router-dom`)             |
| Linting       | Oxlint                                          |
| Language      | JavaScript (JSX)                                |

Tailwind 4 is configured entirely in CSS — there is no `tailwind.config.js`. Design
tokens and custom keyframe animations live in the `@theme` block of `src/index.css`.

## Running locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/guptaalka1/acpl_assignment.git
cd acpl_assignment
npm install
npm run dev
```

The dev server prints a local URL, by default <http://localhost:5173>.

### Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the dev server with hot reloading |
| `npm run build`   | Production build into `dist/`           |
| `npm run preview` | Serve the production build locally      |
| `npm run lint`    | Run Oxlint                              |

## Folder structure

Components are split by responsibility. `App.jsx` only owns routing and the page
shell; `pages/Home.jsx` composes the landing page from section components.

```
src/
├── App.jsx                      Router, persistent Navbar + Footer
├── main.jsx                     React root
├── index.css                    Tailwind import, theme tokens, keyframes
├── pages/
│   ├── Home.jsx                 Composes every landing-page section
│   ├── About.jsx
│   ├── Contact.jsx
│   └── NotFound.jsx
└── components/
    ├── layout/
    │   ├── Navbar.jsx           Sticky glass navbar + mobile drawer
    │   └── Footer.jsx           Contact details + enquiry form
    ├── ui/
    │   ├── ShinyBadge.jsx       Pill badge with animated border shine
    │   ├── AcplLogo.jsx
    │   ├── FeatureBox.jsx       Bordered box with corner brackets
    │   ├── Page.jsx             Shared inner-page heading layout
    │   └── buttonStyles.js      Shared primary / outline button classes
    └── home/
        ├── Hero.jsx             Headline, stats, partner marquee, map
        ├── PartnersEcosystem.jsx
        ├── Services.jsx
        ├── CyberCare.jsx
        ├── Products.jsx
        ├── DemoCallToAction.jsx
        ├── Testimonials.jsx
        └── Insights.jsx
```

## Features implemented

### Layout and routing

- Persistent navbar and footer with routed content in between, so only the middle
  of the page changes between routes.
- Routes for `/`, `/about`, `/contact`, plus a custom 404 catch-all.
- Sticky translucent navbar with backdrop blur, inset from the viewport edges.

### Responsiveness

- Mobile, tablet, and desktop layouts via Tailwind breakpoints.
- Hamburger menu on mobile that expands into an animated nav drawer and closes on
  selection.
- Multi-column grids collapse to single column; the hero, product blocks, and
  ecosystem diagram all reflow at narrow widths.

### Animations and interactions

Beyond what the design specified, the following motion was added:

- **Shiny badge borders** — a conic gradient rotates behind each section pill so a
  white highlight travels around its one-pixel rim.
- **Sticky card stack** — the four service cards progressively stack on top of one
  another as you scroll, releasing after the fourth.
- **Animated CyberCare timeline** — the connector line and dots fill top to bottom
  on an interval, and the active pillar scales up and brightens while the others
  stay dimmed.
- **Vertical icon marquees** — the CyberCare icon grid runs as three columns
  scrolling up, down, and up, with fades at the top and bottom edges.
- **Flowing connectors** — the partner ecosystem diagram animates short dashes
  along each curve: white strips travelling inward to the hub, red strips
  travelling outward to the solution cards.
- **Horizontal logo marquee** — the technology-partner strip scrolls continuously
  with gradient masks at both ends.
- Hover and focus-visible states on every interactive element, plus a slow rotation
  on decorative marks.

### Design system

- Shared button styles mean the brand gradient (`#E41F26` → `#7E1115`) is defined
  once and applies to every call to action.
- Consistent section rhythm: badge, heading with a red accent word, supporting
  paragraph, then content.

## Known limitations

Image assets are placeholders. Product and article thumbnails use
`picsum.photos`, testimonial avatars use `pravatar.cc`, and partner logos other
than Netskope are rendered as inline SVG approximations. Swapping in the real
exports means replacing the `image` and `avatar` values in the data arrays at the
top of the relevant section components.
