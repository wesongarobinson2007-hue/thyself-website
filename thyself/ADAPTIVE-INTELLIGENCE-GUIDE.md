# THYSELF v3 — Adaptive Intelligence Foundation

## What's new
- Date-aware activity occurrences for the current generated weekly timetable.
- Activity outcomes: completed, skipped, missed and rescheduled.
- Optional daily energy, workload and satisfaction check-ins.
- Explainable, rule-based pattern insights. These are advisory; no timetable is changed automatically.
- Adaptive history is included in the existing full JSON backup and the existing Supabase timetable snapshot.
- Local export and deletion controls for adaptive history.

## Install / update
1. Keep a copy of your working v2 folder as a rollback.
2. Extract this v3 archive into a new folder.
3. Open `index.html` through the same local development server you used for v2 (avoid opening the module/auth pages directly as `file://`).
4. Sign in as usual. The existing Supabase project URL and publishable key are retained.
5. In Smart Timetable, generate or open your approved schedule. Mark activities Done or Skip, or use Edit/drag to reschedule.
6. Open **Adaptive Intelligence** in the left navigation. Your current week's planned activities are indexed when the page opens. Save optional daily check-ins there.

## Supabase
No additional SQL migration is required for this foundation. Adaptive data is nested in the existing `thyself_timetable_data.payload` JSON backup, which already has authenticated-user Row Level Security. Continue using the existing `timetable-cloud-schema.sql` setup from v2. Use the Smart Timetable's Cloud Save / Cloud Restore controls to sync and restore the combined snapshot.

Cloud sync remains manual, as in v2. This version does not add realtime sync, background push notifications, or a hosted AI service.

## Data model
Local key: `thyself-adaptive-foundation-v1`.
- `occurrences`: date + timetable activity ID, planned times/duration, status and timestamps.
- `events`: append-only activity outcome/reschedule event trail (bounded to the latest 5,000 events).
- `checkins`: one optional check-in per local calendar date.
- `feedback`: reserved for a later recommendation-feedback iteration.

The app uses local calendar dates (not UTC date slicing) for occurrence keys. Existing v2 progress entries are imported into the adaptive view when the week is indexed.

## Privacy and control
Check-ins are optional. Notes are free text and should not contain information you do not want stored in your account backup. Adaptive history is stored in this browser and included in the user's existing cloud snapshot only when the user performs Cloud Save. Export before deleting. Deleting adaptive history does not delete the timetable, habits, profile or other THYSELF data.

## Current limitations
- The planner is still rule-based; this is not an AI model.
- Weekly timetable occurrences are instantiated for the current week when Adaptive Intelligence is opened. Historical data begins from when this foundation is used; it cannot reconstruct older weeks that were never recorded.
- Insights use simple transparent thresholds and are not medical, psychological or performance judgements.
- Notifications retain v2 browser/page-open limitations.
