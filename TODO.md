# TODO — Inshal Kasu Portfolio Updates

## 1) Assets
- [x] Ensure `public/resume.pdf` exists (copy from provided Downloads path)
- [x] Add `public/profile.jpg` (save provided profile image)
- [x] Confirm `public/favicon.svg` is kept

## 2) SEO + Metadata
- [x] Update `index.html` title, description, theme-color
- [x] Add Open Graph + Twitter tags (no canonical)
- [x] Ensure favicon usage is consistent in metadata

## 3) Hero
- [x] Replace IK circle with `/profile.jpg`
- [x] Update stats to: `1100+` reusable scripts, `55%` AI-assisted testing efficiency gain, `3+ yrs` QA experience
- [x] Ensure resume download button has accessibility labels

## 4) Resume Drawer
- [ ] Update highlights numbers/wording to match new metrics
- [x] Add/adjust aria-labels for download + modal close

## 5) Content updates
- [ ] Replace all “2 years” references to “3+ years”
- [ ] Update About + feature bullets to use `1100+` and `55% AI-assisted testing efficiency gain`

## 6) References section
- [x] Create `src/components/References.jsx`
- [ ] Add 2 reference cards (no testimonial quotes):
  - [x] Huzefa Kapadia — Production Incharge — LinkedIn link
  - [x] Nayan Amrutkar — QA Manager — LinkedIn link
- [ ] Insert References before Contact in `src/App.jsx`

## 7) Skills redesign
- [ ] Update `src/components/Skills.jsx` to render a dark navy/black band
- [ ] Override pills styling in `src/index.css` to be high-contrast white
- [ ] Keep current skills list and add `AI-assisted testing` chip if missing

## 8) Subtle motion / scroll reveal
- [ ] Add `data-reveal` attributes to major sections/cards
- [ ] Implement small `IntersectionObserver` + `is-visible` class (prefers-reduced-motion respected)
- [ ] Add/adjust CSS for fade/slide-up reveals + subtle hover/button transitions

## 9) Accessibility
- [ ] Add aria-label/alt text for profile image, resume downloads, LinkedIn/reference links, and modal controls

## 10) Test
- [ ] `npm run build` passes
- [ ] Verify locally:
  - [ ] `/resume.pdf` downloads
  - [ ] profile image in hero
  - [ ] skills band colors
  - [ ] references links
  - [ ] scroll reveal + reduced-motion
  - [ ] no horizontal overflow
  - [ ] page head metadata looks correct

