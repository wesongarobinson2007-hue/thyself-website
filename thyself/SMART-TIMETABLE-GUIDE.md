# THYSELF Smart Timetable — Version 2.0

The Smart Timetable is integrated into the existing THYSELF dashboard. Open **Smart Timetable** from the sidebar.

## Included capabilities

- Lifestyle assessment for wake/sleep window, focused workload, energy preference, fixed weekly commitments, activity priorities and preferred scheduling periods.
- Balanced, Focus-led and Gentle & flexible planning modes.
- Deterministic weekly scheduling with fixed-event conflict detection, per-day workload caps, time buffers, meal windows and recovery breaks.
- Explanations and warnings for unplaced activities and conflicting fixed commitments.
- Switchable weekly and single-day calendar views.
- Drag-and-drop activity movement between weekdays, with collision checks.
- Mark flexible sessions done or skipped; completion is logged locally for the current generated week.
- Edit an activity's day and start time with basic waking-window and overlap checks.
- Move incomplete sessions to other days with available space.
- Save/load/delete reusable schedule templates.
- Export a timetable or full local backup; import a full backup.
- Optional Supabase cloud backup/restore, protected by a per-user Row Level Security policy.
- Optional browser reminders, while the dashboard page remains open and notification permission is granted.

## Install / update

1. Back up your current THYSELF folder.
2. Extract the consolidated THYSELF ZIP.
3. Replace the contents of your working THYSELF folder with the included `thyself` folder contents, or copy the included files over the matching files. Keep your own unrelated files.
4. Run `index.html` with VS Code Live Server or another local web server. Do not use `file://` for Supabase-authenticated use.
5. In Supabase Dashboard → SQL Editor, run `timetable-cloud-schema.sql` once to create the private cloud-backup table.
6. Sign in and open **Smart Timetable** in the sidebar.

The timetable feature is loaded through the existing `smart-timetable.js` script tag in `index.html`, and the existing app navigation already routes to it. The new styles are appended to `styles.css`.

## Data and privacy notes

The assessment, generated timetable, completion log and templates are stored locally in `localStorage`. You can also use **Sync to cloud** and **Restore cloud** after running `timetable-cloud-schema.sql`. Cloud backup stores one JSON snapshot per authenticated user in Supabase; Row Level Security restricts access to that user. Cloud sync is manual (not continuous real-time sync). Do not clear browser site data until you have confirmed a cloud backup or downloaded a local backup. The existing Supabase authentication flow is preserved.

Browser notifications are local reminders only. They require browser permission and the THYSELF page to remain open; they are not background push notifications. The reminder checks the five-minute-before window for activities.

## Scheduling rules and limitations

- Fixed commitments use `Day|Start|End|Title`, with full weekday names and 24-hour times.
- Activities use `Title|Category|Minutes|Days/week|Priority|Preferred period`.
- Priority is `High`, `Medium` or `Low`; preferred period is `Morning`, `Afternoon`, `Evening` or `Any`.
- The scheduling engine uses 15-minute placement increments and applies the configured buffer around existing blocks.
- A weekly schedule is a proposed recurring pattern, not a calendar synced to real dates.
- Drag-and-drop moves an activity between weekdays while preserving its start time. The Edit action also lets the user choose a weekday and start time. It does not yet support resizing an activity by dragging its edges.
- The incomplete-session tool moves sessions into available weekly slots but does not infer deadlines or automatically rewrite fixed commitments. It is user-triggered; the system does not silently rearrange the timetable.
- Overnight activities should be split into separate blocks.

## Next engineering stage

A subsequent release should add Supabase persistence with Row Level Security, a richer interactive calendar, date-aware occurrence tracking, background/server push reminders, and more advanced adaptation using user feedback. These are not represented as already implemented in this browser-only release.
