# Campus Clubs

Campus Clubs is a university club portal built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. It provides a starting point for students to explore campus clubs and for council users to access club-management pages.

> **Project status:** This repository is under active development. Club and user data currently include demo/mock data; do not treat the current authentication or data layer as production-ready.

## Current features

- Club directory data for Robotics Club, Debate Society, Photography Club, and Hiking Club.
- Club information organized into **About**, **Events**, and **Members** sections.
- Application routes for authentication and council/admin pages.
- A demo login flow and role checks used by the current prototype.

Some areas are not complete yet. In particular, the registration form does not currently submit a registration action. The homepage and project metadata are also being updated from the default Next.js starter content.

## Tech stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- ESLint

## Getting started

### Prerequisites

- Node.js (use a current supported LTS release)
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Rehabmoh649/campus-clubs-2026.git
cd campus-clubs-2026
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server (after building) |
| `npm run lint` | Run ESLint |

## Project structure

```text
app/          Next.js routes, layouts, and server actions
components/   Reusable UI components
lib/          Demo data and application helpers
public/       Static assets
```

## Data and authentication note

The current prototype uses hard-coded sample club and user data. Authentication helpers are intended for demonstration and development only. Replace these with a secure authentication provider and persistent database before deploying for real users. Never store real passwords in source code.

## Deployment

**Live deployment:** Not yet confirmed.



## Development and testing

Before submitting changes, run:

```bash
npm run lint
npm run build
```

Automated tests are not configured in the repository yet; adding basic component and page tests is part of the planned improvements.

## Contributing

1. Create a focused branch for your change.
2. Keep commits small and use descriptive messages (for example, `docs: improve project README`).
3. Run linting and the production build before opening a pull request.

1. Create a focused branch for your change.
2. Keep commits small and use descriptive messages (for example, `docs: improve project README`).
3. Run linting and the production build before opening a pull request.