# Henre Aidenry Saludo: Portfolio

A personal portfolio that presents my work as four layers: interface, application, data and hardware. Each project shows which layers it uses.

**Live site:** not deployed yet

## Features

- Home, Projects, Skills and Contact sections with smooth navigation
- Responsive layout for phones, tablets and desktops
- Contact form with validation and a success message (it opens your email app; it does not send by itself)
- Keyboard focus styles and reduced-motion support

## Technologies

- HTML, CSS and JavaScript
- [Vite](https://vite.dev) for development and builds
- Funnel Display and Funnel Sans, self-hosted through Fontsource

## Setup

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then check it with `npm run preview`.

## Adding a project

Add one object to the `projects` list in `src/data.js`. The page builds the rest.
