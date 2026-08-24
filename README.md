# Dashboard Model

Small React dashboard for the practical challenge.

It uses the public JSONPlaceholder mock API and turns `users` plus `todos` into an operations-style dashboard with useful task metrics.

## What it shows

- Total tasks
- Completed tasks
- Completion rate
- Open tasks
- Best completion rate by user
- Most overloaded user by open tasks
- User-level table with progress bars

## API

- `https://jsonplaceholder.typicode.com/users`
- `https://jsonplaceholder.typicode.com/todos`

## Run locally

```bash
npm install
npm run start
```

## Build

```bash
npm run build
```

## Approach

The dashboard fetches both API resources in parallel, normalizes the data in React with `useMemo`, and keeps loading, error, empty, and refresh states explicit. The UI is intentionally compact and metric-first, like a SaaS operations dashboard rather than a marketing page.

## Structure

- `src/modules/dashboard`: dashboard page, API access, types, and metric helpers
- `src/components`: reusable UI components
- `src/styles`: global CSS and dashboard visual styles
