# jacobstone.co.uk

My design portfolio, built with Astro and hosted on Vercel.

**Live:** https://jacobstone.co.uk

![Portfolio homepage](docs/screenshot.jpg)

## What's in it

- Homepage with hero, selected work, about and contact sections
- Long-form case studies for **Multiply**, **Tred** and **Kachinga** (`src/pages/portfolio/work/`)
- Downloadable CV
- Motion that respects `prefers-reduced-motion`

## Stack

- [Astro](https://astro.build): static output, no client framework
- Plain CSS, no CSS framework (`src/styles/global.css`)
- Vercel hosting and analytics

## Structure

```
src/
  components/   Nav, Hero, Work, About, Contact, CaseNav
  layouts/      Shared page layout and meta/OG tags
  pages/        Homepage and case studies
  styles/       Global styles
public/         Images, video, CV, favicons
```

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
