# Campus Clubs

Campus Clubs is a university club portal built with Next.js, TypeScript, and Tailwind CSS. It provides a platform for students to explore campus clubs and allows authorized student council members to access club management pages.

> **Project Status:** This project is under active development. Club and user data currently use demo/mock data. The authentication and data layers are intended for demonstration purposes and are not production-ready.

## Current Features

- **Project Setup & Documentation:** Established the initial Campus Clubs project structure and added project documentation.
- **Homepage & Shared Layout:** Implemented a redesigned homepage with shared navigation and consistent styling.
- **Club Pages & Navigation:** Added individual club pages with About, Events, and Members tabs.
- **Event Details:** Implemented dedicated pages for individual club events, with a custom "Event Not Found" page for invalid event URLs.
- **Error Handling:** Added a custom "Club Not Found" page for invalid club URLs.
- **Authentication:** Implemented a simple login system using predefined Member and Admin accounts with cookie-based sessions, without requiring a database.
- **Protected Admin Dashboard:** Added `/admin`, `/admin/clubs`, and `/admin/events` routes with a shared admin sidebar. Authenticated council members are intended to access these pages, while authenticated users visiting `/login` are redirected to `/admin`.
- **Automated Testing:** End-to-end tests using Playwright.

## Tech Stack

- [Next.js](https://nextjs.org/) 16
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Playwright](https://playwright.dev/) for end-to-end testing
- ESLint

## Getting Started

### Prerequisites

- Node.js (a current supported LTS release)
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Rehabmoh649/campus-clubs-2026.git
cd campus-clubs-2026
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint |

## Project Structure

```text
app/          Next.js routes, layouts, and server actions
components/   Reusable UI components
lib/          Demo data and application helpers
public/       Static assets
```

## Data and Authentication

The current prototype uses hard-coded sample club and user data. Authentication is implemented using predefined accounts and cookie-based sessions.

These mechanisms are intended for development and demonstration only. Before deploying for real users, replace the demo authentication with a secure authentication solution and use a persistent database. Never store real passwords in source code.

## Deployment

**Live Deployment:** [https://campusclubs2026.vercel.app/clubs](https://campusclubs2026.vercel.app/clubs)

## Development and Testing

Before submitting changes, run the following commands:

```bash
npm run lint
npm run build
```

## Automated Testing

The project uses **Playwright** for end-to-end testing.

The current test suite covers:

- Homepage content and navigation.
- Display of all available clubs.
- Club details and navigation tabs.
- Handling of unknown club URLs.
- Member login and redirection to the admin dashboard.
- Protection of admin routes against unauthenticated users.

Run the tests using:

```bash
npx playwright test --project=chromium
```

All six tests currently pass successfully in Chromium. Update this number if the count changes.

## Contributing

1. Create a focused branch for your changes.
2. Keep commits small and use descriptive commit messages (e.g., `docs: improve project README`).
3. Run linting and the production build before submitting a pull request.