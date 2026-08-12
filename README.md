# IronRoot Landscaping — Website

A premium, multi-page marketing site built with Next.js (App Router), React, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  layout.tsx          Root layout — fonts, <Navbar>, <Footer>, metadata
  page.tsx             Home
  services/page.tsx    Services
  projects/page.tsx    Projects (portfolio)
  about/page.tsx        About
  contact/page.tsx     Contact / Free Estimate
  globals.css          Design tokens, the "cut corner" signature utility, animations

components/            Reusable UI: Navbar, Footer, ServiceCard, ProjectCard,
                        CTASection, TestimonialCard, EstimateForm,
                        BeforeAfterSlider, ProjectsGallery, StatsSection,
                        WhyChooseUs, ProcessSteps, ScrollReveal, FloatingCallButton

config/site.ts          Single source of truth for all company content —
                        name, phone, email, hours, service areas, social links,
                        services, projects, testimonials. Edit this file to turn
                        the demo into a real client site.
```

## Swapping in real photography

Every image in `config/site.ts` currently points at an Unsplash placeholder URL,
with a comment showing the matching local path, e.g.:

```ts
heroHome: 'https://images.unsplash.com/...', // -> /images/hero/home.jpg
```

To go fully local:
1. Drop your photo at the path shown in the comment, under `/public`.
2. Replace the URL in `config/site.ts` with that local path (e.g. `/images/hero/home.jpg`).
3. Once nothing in `config/site.ts` points at `images.unsplash.com`, you can remove
   the `remotePatterns` block in `next.config.js`.

## Notes

- The before/after slider, project filtering, lightbox, and estimate form
  validation are all functional, client-side interactions — no backend yet.
- `EstimateForm` currently just validates and shows a confirmation state on
  submit. Wire its `onSubmit` handler up to your email service, CRM, or API
  route when you're ready to go live.
- Add a real `favicon.ico` and Open Graph image under `/public` before launch.
