# Aangi Shah — Product Designer Portfolio

Personal portfolio website for **Aangi Shah** (Product Designer, Anand, Gujarat), built with Next.js App Router, React, and TypeScript.

## Overview

- **Hero & 360° Avatar Scrubber:** Cursor-tracking video scrubber (`AvatarVideoScrubber`) sampling frames from dual rotation videos (`public/avatar/character-turn.mp4` and `public/avatar/character-turn-2.mp4`).
- **Selected Work & Case Studies:** Project index and dedicated case studies for *Scholarflex*, *VezGo app*, *Product system*, *VezGo Admin*, *Exotic website*, *ExoStock redesign*, *Branding*, and *Arunika Studio*.
- **Interactive Modules:** Intro tabs (`InteractiveIntroTabs`), AI prompt input component lab (`PromptLab`), visual design archive (`VisualArchiveGrid`), interactive contact composer (`ContactComposer`), and keyboard navigation (`KeyboardNav`).

## Tech Stack

- **Framework:** Next.js `^15.3.0` (App Router)
- **UI & Language:** React `^19.0.0`, TypeScript `^5.8.0`
- **Icons & 3D:** `lucide-react`, `three`
- **Typography (`next/font/google`):** `Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`

## Routes

| Route | Description | Source |
| --- | --- | --- |
| `/` | Home hero, selected work, and component lab | `src/app/page.tsx` |
| `/work` | Full project list and portfolio sitemap | `src/app/work/page.tsx` |
| `/work/scholarflex` | Scholarflex case study | `src/app/work/scholarflex/page.tsx` |
| `/work/arunika` | Arunika Studio case study | `src/app/work/arunika/page.tsx` |
| `/work/[slug]` | Dynamic case study route | `src/app/work/[slug]/page.tsx` |
| `/about` | Background and design approach | `src/app/about/page.tsx` |
| `/experience` | Experience timeline | `src/app/experience/page.tsx` |
| `/visual-design` | Visual design archive | `src/app/visual-design/page.tsx` |
| `/contact` | Contact details and message composer | `src/app/contact/page.tsx` |

## Project Structure

```text
├── public/
│   └── avatar/              # 360° character turn videos
├── src/
│   ├── app/                 # App Router pages, layout, and global styles
│   ├── components/          # UI, navigation, interactive, and visual components
│   └── data/
│       └── projects.ts      # Portfolio project catalog and metadata
├── next.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start the production server
npm start

# Run ESLint
npm run lint
```
