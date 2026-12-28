# THYSELF — The Art of Becoming

A responsive, browser-based personal development dashboard with Supabase authentication and a hybrid Smart Timetable generator.

## Run locally

Open this folder in VS Code and use Live Server to serve `index.html`. Supabase authentication should be tested through the configured local redirect URL; do not open the site using `file://`.

## Smart Timetable v2.0

Open **Smart Timetable** in the dashboard navigation. The feature includes lifestyle assessment, a deterministic weekly scheduling engine, fixed-commitment conflict detection, workload and recovery rules, explanations, a weekly/day view, activity completion and skip logging, manual day/time adjustment, incomplete-session rescheduling, saved templates, JSON backup/import and optional browser reminders.

See `SMART-TIMETABLE-GUIDE.md` for usage, installation, data handling and known limitations. Run `node smart-timetable-tests.js`, `node adaptive-intelligence-tests.js`,
`node theme-manager-tests.js` and `node app-shell-tests.js` to execute the included
scheduling, intelligence, theme and dashboard smoke checks.

## Data storage

The existing dashboard data and the current timetable prototype use browser `localStorage`. Supabase authentication is present, but timetable records are not yet synced to a cloud database in this release. Export a backup before clearing browser site data or moving to another browser/device.

## Project files

- `index.html` — dashboard structure and script loading.
- `styles.css` — responsive dashboard and timetable styles.
- `app.js` — navigation and dashboard modules.
- `smart-timetable.js` — timetable assessment, scheduling, editing, progress, templates and reminders.
- `smart-timetable-tests.js` — basic scheduling-engine tests.
- `auth.html`, `auth.js`, `auth.css`, `dashboard-auth.js` — existing Supabase authentication flow.


## THYSELF v3 — Adaptive Intelligence
See `ADAPTIVE-INTELLIGENCE-GUIDE.md` for installation, data handling, cloud backup and current limitations. Adaptive history is included in the existing Supabase JSON snapshot; no additional SQL migration is needed.


## Phase 1–3 integration

The application opens on the dashboard by default. The Forest Design System is loaded after the original stylesheet so existing component and timetable selectors remain available while the new visual tokens take precedence. Theme preference is stored locally under `thyself-theme-preference`; the previous `thyself-theme` value is migrated on first use. Authentication uses the same design system and theme manager.

The dashboard surfaces daily commitments, goals, open tasks, personal focus and the existing Adaptive Intelligence summary. Existing task, goal, reflection, timetable and authentication flows remain in the original application modules.
