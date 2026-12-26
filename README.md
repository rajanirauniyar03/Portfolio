# Rajani Rauniyar — Personal Portfolio

An editorial, creative-tech personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Three.js / React Three Fiber**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack
- **Framework:** Next.js 15 + TypeScript
- **3D Visuals:** Three.js, `@react-three/fiber`, `@react-three/drei` (interactive WebGL orbital astrolabe with pointer parallax, drag-to-orbit, theme-aware crystal lighting, and graceful SVG fallback)
- **Styling:** Tailwind CSS v4 with custom midnight navy / lavender / violet / off-white design tokens and toggleable light mode (*Alabaster Iris*)
- **Motion:** Framer Motion (scroll progress bar, staggered reveals, `layoutId` active pills, animated case study drawer, quick-contact popover, reduced-motion aware)

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For production build verification:

```bash
npm run build
npm run start
```

## Updating Social & Repository Links

All personal, project, education, experience, and certification details live in one single file:

- [`src/data/profile.ts`](./src/data/profile.ts)

To enable live external links for **GitHub**, **LinkedIn**, and each project's **GitHub Repository**, replace the `null` values for `githubUrl`, `linkedinUrl`, and each project's `repoUrl` with your verified URLs. External link buttons appear automatically once populated.
