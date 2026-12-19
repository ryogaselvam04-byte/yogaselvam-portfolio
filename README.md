# Yogaselvam R | Portfolio

React 18 + Vite 5 portfolio for **Yogaselvam R, MEAN Stack Developer** (freelance brand: ZCODERS).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Node 18 or newer is required.

## Tech stack

React.js, Vite, Tailwind CSS (base reset) + hand-written CSS in `src/styles`, GSAP + ScrollTrigger, Framer Motion,
Three.js through React Three Fiber, Lucide React, React Router DOM (HashRouter), plain JavaScript (ES6+).
No other runtime dependencies.

## Structure

```
src/
  components/   Navbar, CinematicIntro, Hero (+HeroScene, Ticker), About, Skills, Projects,
                Freelance, Experience, Contact, JadeChatbot, Footer, Cursor
  pages/        Home, ProjectDetail (/project/:id), NotFound
  data/         portfolio.js (ALL site content), jadeKnowledge.js (JADE's brain)
  hooks/        useScrollSpy, useSectionNav, useCountUp, useSpeech, useJade
  animations/   gsapSetup.js, variants.js
  styles/       base.css, intro.css, hero.css, sections.css, jade.css
  assets/       images/ (portrait + transparent cutout), icons/ (ZCODERS mark, JADE logo), resume.pdf
public/         resume.pdf (download link), favicon, social preview image
```

## Change content

Everything visible (name, links, skills, all 14 projects, experience, freelance text) lives in
**`src/data/portfolio.js`**. JADE reads the same file, so her answers update automatically.

Things worth checking in that file (written from your resume and earlier project notes):

- Project descriptions for FitTrack AI, Plant Care Assistant, Digital Notice Board and Programming MCQ Practice are short and
  their tech stacks are general, because the exact stacks were not in the material I had. Edit `stack` and `description`.
- Give a project a `repo: 'https://github.com/...'` field and its "View on GitHub" button will point there instead of your profile.
- Swap the ZCODERS mark: replace `src/assets/icons/zcoders-mark.svg` (or change the import in `Freelance.jsx`) with your own neon-blue logo.

## Look and animation

Cobalt blue + lime on ink and paper, Syne (display) + Figtree (body), chunky flat buttons with offset shadows.

- **Loading screen:** waits for the fonts and your portrait, then a laser draws the portrait row by row in a cobalt-to-lime duotone (white-hot burn, scan line, sparks) while a % counter and progress bar run. The moment it finishes, your name and "MEAN Stack Developer" appear with a laser underline, then three colour panels wipe up to reveal the site. About 6 seconds, once per session. Skip button or Esc, "Replay intro" in the footer, skipped for reduced-motion visitors. The drawing engine is `src/animations/laserDraw.js`; `DRAW_MS` in `src/components/CinematicIntro.jsx` sets how long the drawing takes.
- **Hero:** letters flip up (GSAP), the lime arch rises behind your cut-out portrait, a spinning text badge pops in, and wireframe solids orbit the portrait and tilt with the mouse (React Three Fiber). The tech ticker is text only and flows left to right.
- **Navbar:** floating pill with a sliding lime highlight (Framer Motion layout animation) and a circular-reveal mobile menu.
- **About:** bento grid, the statement lights up word by word on scroll, counters count up.
- **Skills:** four panels; click one and it opens wide with its tools.
- **Projects:** the section pins and the 14 project cards slide sideways as you scroll (GSAP ScrollTrigger), with a progress bar and counter. On mobile it is a swipeable row.
- **Freelance (ZCODERS):** neon-blue section with 3D flip cards.
- **Experience:** a vertical line draws itself as you scroll.
- **Contact:** big blue section, hover-underline email, form that opens your email app.
- **Extra effects (all in `src/components/Effects.jsx` unless noted):**
  scroll-progress bar at the top (`ScrollProgress.jsx`), section headings wipe in, cards / flip cards / steps / contact rows reveal one after another,
  floating decor shapes drift at their own parallax speed, buttons and social icons are magnetic and have a shine sweep,
  project / stat / photo / timeline cards tilt in 3D with a glare that follows the mouse, the hero tagline cycles through what you build
  and its letters jump on hover, the hero 3D scene has a slow lime dust cloud, the project cards skew with scroll speed,
  the cursor shows labels ("Open", "Flip") over cards, and project pages open with a lime wipe.
- Custom dot-and-ring cursor on desktop. Everything respects `prefers-reduced-motion`.
- To use another photo: replace `src/assets/images/yoga-cutout.png` (transparent PNG, square works best). The same cut-out is used by the loading screen and the hero.

## JADE chatbot

- Built-in knowledge of your resume, all 14 projects, skills, freelance services and contact details, works offline.
- Female voice (browser speech synthesis, prefers an Indian-English female voice if the device has one), toggle in the chat header.
- Microphone button for spoken questions (Chrome, Edge and Safari).
- Optional: copy `.env.example` to `.env` and add `VITE_GEMINI_API_KEY` so JADE can answer open-ended questions with Gemini.
  A key in a front-end app is visible to visitors, so use a restricted key, or leave it empty and use the built-in brain.

## Deploy

`vite.config.js` uses `base: './'` and the app uses `HashRouter`, so the `dist/` folder works on GitHub Pages, Netlify, Vercel
or any static host with no rewrite rules.
