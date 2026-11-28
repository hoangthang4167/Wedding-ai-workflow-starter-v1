# ARCHITECTURE — Wedding Invitation Platform

> Status: Initial architecture proposal for the frontend-first MVP. Update only after the project owner approves a change.

## 1. Current phase

Frontend-only React application. Use local, typed mock data. Do not create backend services or database resources in this phase.

## 2. Approved starting stack

- React + TypeScript.
- Vite for development and production build.
- CSS Modules and standard CSS.
- npm as the initial package manager.
- Fetch API when a real HTTP API is introduced.
- Git and GitHub for version control and collaboration.

Do not add a router, form library, state library, UI kit, animation library, or icon package until a task demonstrates the need and the project owner approves it.

## 3. Suggested frontend organization

Adapt this structure as the app grows; do not create empty folders solely to match a diagram.

```text
src/
├── app/                 # App composition and app-level providers, if needed
├── components/          # Shared UI components
├── features/
│   └── invitation/      # Invitation-specific sections and components
├── data/                # Typed mock data
├── styles/              # Global styles, tokens, resets
├── types/               # Shared domain types
├── App.tsx
└── main.tsx
```

Use a component-specific CSS Module next to its component. Keep mock content separate from presentation where practical.

## 4. Data flow

For the first milestone:

`typed local mock data -> invitation page/container -> presentational components`

Do not simulate a backend with unnecessary abstractions. Keep data shapes ready to be moved behind an API later, but do not implement speculative API clients.

## 5. Future backend direction (not part of current implementation)

Potential later stack, subject to a separate architecture decision:

- Node.js + Express, preferably TypeScript.
- PostgreSQL for relational data.
- Supabase Auth and Storage if they fit approved authentication and media needs.
- REST API between frontend and backend.

No database schema, environment configuration, API endpoints, migrations, or cloud project should be created until the backend phase is explicitly approved.

## 6. Quality and change control

- Use semantic HTML, typed props, and mobile-first CSS.
- Avoid `any`, unnecessary dependencies, and global style leakage.
- Run the checks that exist in `package.json`; do not assume lint/test scripts are installed.
- Ask for approval before adding dependencies or changing the stack, routing, data contracts, deployment, or backend scope.
