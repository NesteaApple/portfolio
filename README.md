# Henre Aidenry Saludo: Portfolio

A personal portfolio that presents my work as four layers: interface, application, data and hardware. Each project shows which layers it uses.

**Live site:** https://nesteaapple.github.io/portfolio/

## Features

- A 3D stack that separates into four layers at the press of a button; pick a project to light up the layers it uses
- Home, Projects, Skills and Contact sections with smooth navigation
- Dark mode that remembers your choice
- Featured repositories with live details from the GitHub API
- Responsive layout for phones, tablets and desktops
- Contact form with validation that sends messages through [Web3Forms](https://web3forms.com), with an email link as a fallback
- Keyboard focus styles and reduced-motion support, plus a flat version when 3D is unavailable

## Technologies

- HTML, CSS and JavaScript
- [Three.js](https://threejs.org), loaded only when the 3D section is near
- [Vite](https://vite.dev) for development and builds
- Funnel Display and Funnel Sans, self-hosted through Fontsource

## Setup

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then check it with `npm run preview`.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

## Adding a project

Add one object to the `projects` list in `src/data.js`. The page builds the rest. Featured repositories are in the `github` list in the same file.
