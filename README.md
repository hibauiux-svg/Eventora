# Eventora — Onboarding

Onboarding flow for **Eventora**, a B2B event management platform (Event Manager version).

Flow: **Role → About you → Setting up workspace (loading) → Workspace ready**

## Run locally

```bash
npm install
npm run dev
```

## Review a single screen

Add a query parameter to the URL:

- `/?screen=details`
- `/?screen=loading&frozen=1` (loading screen held at 55%)
- `/?screen=ready`

## Stack

React 18 + Vite, plain CSS (design tokens in `src/styles.css`). Deployed on Vercel.
