# ZukeLabs.com

Official website for ZukeLabs — a tech company that builds software products and offers technology consultancy.

**Stack:** Rails 8 · Inertia.js · React · Tailwind CSS v4 · PostgreSQL · Vite

---

## Quick Start

### 1. Environment

Copy `.env.example` to `.env` and fill in values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `DATABASE_USERNAME` | Your local PostgreSQL username |
| `DATABASE_PASSWORD` | Your local PostgreSQL password |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 Client ID from Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 Client Secret from Google Cloud Console |

### 2. Install dependencies

```bash
bundle install
npm install
```

### 3. Create database

```bash
bundle exec rails db:create
```

### 4. Start dev servers

```bash
bin/dev
```

Starts Rails on port 3000 + Vite dev server together.

---

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project → APIs & Services → Credentials
3. Create OAuth 2.0 Client ID (type: **Web application**)
4. Add authorized redirect URI:
   - Dev: `http://localhost:3000/auth/google_oauth2/callback`
   - Prod: `https://zukelabs.com/auth/google_oauth2/callback`
5. Paste the Client ID + Secret into `.env`

Only `@zukelabs.com` Google Workspace accounts are permitted.

---

## Zuken Login

The zuken portal is hidden from public navigation.

- **URL:** `/zuken`
- **Auth:** Google SSO only
- **Restriction:** `@zukelabs.com` domain only
- **Dashboard:** `/zuken/dashboard` (redirect after login)

---

## Color System

All design tokens live in `app/frontend/styles/tokens.css`.

Each token has an inline comment describing exactly where it's used. Change a value once, it updates everywhere.

Key tokens:
- `--color-acid` — Primary brand accent (CTAs, active states, logo mark)
- `--color-bg-base` — Root page background (deepest layer)
- `--color-text-primary` — Main body and heading text
- `--color-purple` — Services section accent color
- `--color-coral` — Products section accent color
- `--color-blue` — Links and secondary CTAs

---

## Project Structure

```
app/
  frontend/
    entrypoints/application.jsx  ← Inertia bootstrap + CSS import
    styles/tokens.css            ← Design tokens + Tailwind import
    Pages/
      Home.jsx                   ← Public homepage (hero/services/products/about/cta)
      Zuken/
        Login.jsx                ← Hidden zuken login (/zuken)
        Dashboard.jsx            ← Zuken dashboard (/zuken/dashboard)
    components/
      Nav.jsx                    ← Site navigation
  controllers/
    pages_controller.rb          ← Public pages
    zuken_controller.rb          ← Login / logout
    auth_controller.rb           ← Google OAuth callback + domain check
    dashboard_controller.rb      ← Protected dashboard
```
