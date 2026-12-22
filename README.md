# ORVANTA — First Website Build

A React + Vite implementation of the ORVANTA premium business-management SaaS website concept.

## Stack

- React 19 + Vite 8
- Motion for React (`motion/react`) for interface transitions
- GSAP + ScrollTrigger for cinematic scroll choreography
- React Flow (`@xyflow/react`) for the interactive workflow builder
- Lucide React for icons
- Geist + Geist Mono for typography

## Requirements

- Node.js 20.19+ (Node 22 LTS recommended)
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Included routes

- `/` — Complete 12-section homepage prototype
- `/how-it-works` — Separate three-stage How It Works experience

## Implemented interactions

- Responsive floating navigation and mobile menu
- Scroll-controlled Swarm Build sequence on desktop, with Skip Build
- Interactive six-module Business Ecosystem
- Simulated AI Assistant prompt and response experience
- Interactive React Flow workflow canvas: add nodes, connect, configure, run simulation and inspect logs
- Three-step How It Works selector
- Business Insights metric selector and interactive chart period controls
- Adaptive Small / Growing / Enterprise workspace
- Trust and transparency explorer
- Pricing concept cards, billing-view selector and expandable comparison
- Responsive footer accordions and back-to-top control
- Shared animated emerald background paths across the complete homepage and the separate How It Works route
- Corrected AI Assistant two-column alignment and Final CTA brand-mark/headline spacing

## Important prototype notes

- ORVANTA is a working brand name. Check trademark, company-name and domain availability before commercial launch.
- Pricing plans, names, billing terms, entitlements and prices are concept placeholders, not an offer.
- Customer testimonials, logos, certifications, security statements and performance claims are not fabricated. The trust section explicitly reserves customer evidence for verified material.
- AI responses, analytics values, workflow execution and product statistics are illustrative frontend simulations. There is no backend, authentication, database, live AI, payment processing or production integration.
- The contact email in the final CTA uses an `.example` placeholder and must be replaced before launch.
- Geist is loaded from Google Fonts. For production, self-host approved Geist font files if desired and configure the appropriate font licensing and CSP.

## Project structure

```text
src/
  App.jsx
  main.jsx
  components/
    ui.jsx
    WorkflowBuilder.jsx
  pages/
    HowItWorks.jsx
  styles/
    global.css
```

This is the first integrated website build. The next iterations should refine individual sections against the visual direction, test all responsive states in a browser, and connect only verified production services.

## Alignment and background update

- The Final CTA brand mark now sits in normal content flow above the eyebrow and headline; it no longer overlaps the heading.
- The AI Assistant workspace aligns with the headline area on desktop and stacks cleanly on tablet/mobile.
- A reusable animated SVG path field now sits at the application shell and remains continuous behind every homepage section and the separate How It Works route. It uses the existing `motion/react` dependency and ORVANTA dual-emerald palette.
- The path background uses 36 paths in each of two opposing layers, stronger but restrained emerald strokes, a soft vignette and translucent section backdrops so it remains visible without reducing dashboard readability. It respects reduced-motion preferences and is decorative (`aria-hidden`, non-interactive).
- The original app architecture remains React + Vite + JavaScript. The supplied shadcn/Tailwind/TypeScript example was adapted rather than migrating the project unnecessarily.


## Site-wide animated background update

- The global `SiteBackground` is rendered once by the application shell, so both `/` and `/how-it-works` share the same fixed animated path field.
- Section surfaces use carefully tuned translucent charcoal overlays; dashboard cards, workflow surfaces and other content panels remain solid for contrast.
- The AI Assistant and Final CTA no longer render duplicate local path layers.
- Background intensity is responsive and remains visible on mobile, while reduced-motion users receive a static version.

## Global background + scroll stability fix

- Replaced the previous per-path Motion keyframe loops with a deterministic SVG path field animated by CSS `stroke-dashoffset`. This removes repeated `pathLength`/`pathOffset` keyframe resets that could look like flicker.
- The background is rendered once at the app shell with an explicit stacking order: fixed background at layer 0, route content at layer 1, and navigation above both. This fixes the negative-z-index stacking issue that could hide the paths behind the page background.
- The fixed path field is pointer-events-none and does not participate in section layout, so GSAP ScrollTrigger pinning cannot move or resize the background.
- Sections now use lighter translucent charcoal overlays; product cards and dashboard panels stay opaque enough for contrast.
- Swarm Build now uses a shorter pinned sequence, lower-frequency React progress updates and a partially visible initial dashboard state so the first scroll frames do not appear empty.
- Reduced-motion mode stops the path animation and displays a static path treatment.

## Product card navigation

The desktop **Product** item opens a three-card ORVANTA product menu. It is adapted from the supplied React Bits CardNav pattern to sit inside the existing floating pill navigation, preserving the ORVANTA logo, the Solutions / How it works / Pricing links and the primary CTA. The mobile menu uses a stacked version of the same cards.

The component uses the project's existing `motion/react` and `lucide-react` dependencies. No additional packages or shadcn/Tailwind migration are required. The product menu links point to the existing homepage sections and the separate `/how-it-works` page.
