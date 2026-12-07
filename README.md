# Outpost: Agentic Workspace

An AI native workspace where you create a workspace, work on files in an editor and chat with an AI agent next to them, in one screen with resizable panels. Workspaces can be shared with a link.

> Work in progress. Right now there's the app shell, the site header and Clerk auth (sign in, sign up, organizations). The landing page, dashboard and workspace screens are next.

## Features

- Sign in / sign up with Clerk, with organizations and an organization switcher
- Site header that changes for signed in and signed out users
- Full screen layout for `/workspace/*` and `/shared/*` pages (no site header there)
- Dark theme with shadcn/ui components

Planned:

- Landing page (hero, features, how it works)
- Dashboard with a list of workspaces + create workspace dialog
- Workspace page with resizable panels: files, editor and AI chat
- Share a workspace with a read only link

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + shadcn/ui (Radix)
- Clerk for auth
- react-resizable-panels, sonner, lucide-react

## Getting started

You need Node 20+ and a Clerk app.

```bash
git clone https://github.com/Krishan17212/agentic-workspace.git
cd agentic-workspace
npm install
```

Make a `.env.local` file with your Clerk keys:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

Then run the dev server and open [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |

## Project structure

```
app/          routes, layout and global styles
components/   AppShell, SiteHeader and shadcn/ui components (ui/)
lib/          helpers (cn)
proxy.ts      Clerk middleware
public/       icons, logo and manifest
```
