# Portfolio Website

A modern portfolio website built with Vite, React, TypeScript, Tailwind CSS, and React Three Fiber.

## Features

- Responsive portfolio layout with sections for hero, about, skills, projects, experience, and education
- 3D visual background using React Three Fiber and Drei
- Animated UI elements with Framer Motion
- Accessible components powered by Radix UI primitives
- Client-side routing with React Router
- Theme-aware styling using Tailwind CSS
- Production-ready build and preview setup with Vite

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router DOM
- React Three Fiber + Drei
- Framer Motion
- Radix UI
- Sonner toast notifications
- Vitest for unit testing

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run tests:

```bash
npm test
```

Run linting:

```bash
npm run lint
```

## Project Structure

- `src/` – application source code
- `src/components/` – reusable UI components and page sections
- `src/pages/` – route-based pages
- `src/components/ui/` – shared UI primitives and design system components
- `src/lib/` – utility functions

## Notes

- The app uses Vite's Rollup configuration for optimized production chunking.
- The email contact action is implemented using a `mailto:` link for easy client launch.
- The project is structured to support easy customization of portfolio content and appearance.

