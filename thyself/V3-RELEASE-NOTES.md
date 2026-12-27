# THYSELF v3 — Release Notes

**Release:** 3.0.0  
**Theme:** The Art of Becoming  
**Foundation:** Existing THYSELF dashboard, Supabase authentication, Smart Timetable v2, plus Adaptive Intelligence Foundation v1.

## Added
- Adaptive Intelligence workspace in the main navigation.
- Local date-aware planned activity occurrences.
- Outcome recording for completed, skipped, missed and rescheduled activities.
- Daily optional energy, workload and satisfaction check-ins.
- Transparent rule-based insights from recorded activity outcomes and recent check-ins.
- Adaptive history export and deletion controls.
- Adaptive data included in the existing full backup and Supabase cloud snapshot.
- Automated Node tests for adaptive data lifecycle.

## Preserved
- Existing THYSELF modules and dashboard.
- Supabase authentication and logout.
- Smart Timetable generation, templates, progress, drag/drop, notifications and cloud backup.
- Existing `thyself_timetable_data` table and RLS model.

## Database
No new table or SQL migration is required. The adaptive data is nested in the existing JSONB backup payload. Keep the v2 `timetable-cloud-schema.sql` migration already installed.

## Verification performed
- JavaScript syntax checks passed for application, timetable, auth, cloud and adaptive scripts.
- Existing Smart Timetable test suite passed (5 checks).
- New Adaptive Intelligence test suite passed (7 checks).
- ZIP integrity checked after packaging.

## Known limitations
- No live Supabase credentials/session were used for an end-to-end remote test in this build environment.
- Cloud sync remains user-triggered/manual.
- Insights are transparent rules, not machine-learning predictions or medical advice.
- Historical occurrences begin when v3 is used; unrecorded older weeks cannot be reconstructed.
- Browser notifications retain the v2 requirement that the page be open.
