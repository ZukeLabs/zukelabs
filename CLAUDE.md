# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Setup

```bash
cp .env.example .env   # fill in DATABASE_PASSWORD, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
bundle install && npm install
bundle exec rails db:create
bin/dev                # starts Rails on :3000 + Vite dev server
```

## Common Commands

```bash
bin/dev                              # start all dev servers (Rails + Vite)
bin/rails test                       # run unit/integration tests
bin/rails test:system                # run system tests (requires Chrome)
bin/rails db:test:prepare test test:system  # full CI test run
bin/rails test test/models/foo_test.rb      # run a single test file
bin/rubocop -f github                # lint Ruby (inherits rubocop-rails-omakase style)
bin/brakeman --no-pager              # security scan
```

## Architecture

**Stack**: Rails 8 + Inertia.js + React 19 + Tailwind CSS v4 + Vite + PostgreSQL

### Request Flow

Rails handles routing and data; Inertia.js bridges to React for rendering — no separate API. Controllers call `render inertia: 'PageName', props: {...}` which mounts the corresponding React component in `app/frontend/Pages/`.

### Authentication

Two auth paths:
1. **Google OAuth** (`auth_controller.rb`) — restricted to `@zukelabs.com` domain via the `hd` parameter in OmniAuth config. Sets `session[:user_db_id]` on success. Uses `User.from_omniauth(auth)` to create/update the user record.
2. **Staff login** (`zuken_controller.rb`) — `/zuken` route with a hidden login page.

`ApplicationController` provides `current_user` (reads `session[:user_db_id]`) and `require_zuken!` (before_action for protected routes).

### Models

- **User** — `uid` + `provider` + `email` (unique). Factory: `User.from_omniauth(auth)`.
- **Project** — `enum :project_type { inhouse: 0, consultancy: 1 }`, `enum :status { ongoing: 0, completed: 1 }`. `tech_stack` is a PostgreSQL string array. Custom validation: `finished_at` must be after `started_at`.

### Frontend Structure

- `app/frontend/entrypoints/application.jsx` — Inertia bootstrap entry point
- `app/frontend/Pages/` — one file per route: `Home`, `Zuken/Login`, `Zuken/Dashboard`, `Zuken/Overview`, `Zuken/Projects`, `Zuken/Team`
- `app/frontend/components/` — shared UI: `Nav`, `DashboardSidebar`, `LogoMark`, `GridBackground`, `Eyebrow`, `ServiceCard`, `ProductCard`, `DeleteModal`, `SlideOver`, `DatePicker`, `FormField`, `Badge`, `TagInput`
- `app/frontend/components/projects/` — project feature components split into `ProjectRow`, `ProjectDrawer`, `ProjectFilters`, `constants.js`. New dashboard features should follow this pattern: one subdirectory per feature with a `constants.js`.
- `app/frontend/styles/tokens.css` — **single source of truth** for brand design tokens. Key tokens: `--color-acid` (primary green), `--color-purple`, `--color-coral`, `--color-blue`, `--color-bg-base`. Typography: Syne (display), DM Sans (body), DM Mono (code).

### Production Database

Production uses Rails multi-database with four separate databases: primary, cache, queue, and cable. Queue and cable have their own migration directories (`db/queue_migrate`, `db/cable_migrate`).

### CI

GitHub Actions runs four jobs on every PR and push to `development`: `scan_ruby` (Brakeman), `scan_js` (`npm audit`), `lint` (RuboCop), and `test` (full suite with Postgres service + Chrome for system tests). Failed system test screenshots are uploaded as artifacts.
