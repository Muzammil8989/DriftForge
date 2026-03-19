# DriftForge

A high-performance muscle car showcase built with Next.js, featuring immersive scroll animations, an interactive 3D car model, and a fully responsive design.

![DriftForge Preview](https://images.unsplash.com/photo-1609386464913-4cbfa39de540?w=1200&auto=format&fit=crop&q=80)

---

## Features

- **Sticky Scroll Panels** — Each section slides over the previous using Framer Motion, creating a layered cinematic effect
- **Interactive 3D Model** — Real-time WebGL car model rendered with React Three Fiber & Three.js
- **Animated Performance Stats** — Counting numbers and expanding progress bars triggered on scroll entry
- **Masonry Gallery** — Three-column masonry image wall with hover reveals and staggered entrance animations
- **Contact Form** — Fully functional form with model selector and success state
- **Fully Responsive** — Optimised for mobile, tablet, and desktop with adaptive layouts

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org) | React framework with App Router |
| [React 19](https://react.dev) | UI library |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | Scroll animations & entrance effects |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | 3D rendering in React |
| [Three.js](https://threejs.org) | WebGL 3D engine |
| [@react-three/drei](https://github.com/pmndrs/drei) | Three.js helpers & loaders |

---

## Sections

| # | Section | Description |
|---|---|---|
| 01 | **Hero** | Full-screen landing with 3D car model and animated headline |
| 02 | **Lineup** | Interactive car carousel with crossfade and spec details |
| 03 | **Performance** | Animated stat bars, counting numbers, and technical spec table |
| 04 | **Gallery** | Masonry image grid with hover effects |
| 05 | **Contact** | Build configuration form with model selector |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/Muzammil8989/DriftForge.git
cd DriftForge/drift-forge
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

---

## Project Structure

```
drift-forge/
├── app/
│   ├── components/
│   │   ├── CarModel.tsx            # Three.js 3D car model
│   │   ├── CarModelWrapper.tsx     # Client wrapper for 3D model
│   │   ├── ScrollStackSection.tsx  # Sticky panel scroll system (Framer Motion)
│   │   ├── HeroSection.tsx         # Hero section with entrance animations
│   │   ├── Navbar.tsx              # Fixed navigation bar
│   │   ├── LineupSection.tsx       # Car carousel section
│   │   ├── PerformanceSection.tsx  # Animated stats section
│   │   ├── GallerySection.tsx      # Masonry gallery section
│   │   └── ContactSection.tsx      # Contact form section
│   ├── globals.css                 # Global styles & design tokens
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Main page composition
├── public/                         # Static assets
├── next.config.ts                  # Next.js configuration
└── package.json
```

---

## Design System

| Token | Value |
|---|---|
| Primary accent | `#fca311` (Orange) |
| Background | `#000000` (Black) |
| Text primary | `#ffffff` |
| Text muted | `white/40` |
