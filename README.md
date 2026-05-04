# Film Collection

A movie catalog application built with **Angular 21** using Signals for all reactive state management (no RxJS).

## Features

- Browse 12 classic films with search filtering
- Film detail pages with full information
- Add/remove films from favorites
- Custom duration pipe (`142 → "2h 22min"`)
- Custom autofocus directive on the search field
- Breadcrumb navigation on every page
- Standalone components, TypeScript strict mode

## Tech Stack

- Angular 21 (standalone components, no NgModules)
- Angular Signals — `signal()`, `computed()`, `effect()`, `input()`, `output()`
- New control flow: `@if`, `@for`
- `withComponentInputBinding()` for signal-based route params
- Pure SCSS, no UI library

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

## Build

```bash
npm run build
```

## Project Structure

```
src/app/
├── components/
│   ├── breadcrumbs/
│   ├── film-card/
│   ├── footer/
│   └── header/
├── data/           # films.data.ts (12 mock films)
├── directives/     # autofocus.directive.ts
├── models/         # film.model.ts
├── pages/
│   ├── about/
│   ├── film-details/
│   ├── home/
│   └── not-found/
├── pipes/          # duration.pipe.ts
└── services/
    ├── breadcrumb.service.ts
    └── film.service.ts
```
