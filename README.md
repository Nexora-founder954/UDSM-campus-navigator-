# UDSM Campus Navigator V19 — Live Visual Checkpoint Tracker

This is an independent, dependency-free GPS checkpoint tracking module to integrate into V18/V19 navigator.

## Files
- `v19-live-tracking.js`: tracking module
- `demo.html`: sample interface (sample coordinates are deliberately fictional placeholders)
- `integration-guide-sw.md`: Swahili integration and Supabase field mapping

## Features
- Browser GPS watch (start/stop)
- GPS accuracy gating (default maximum 60 m)
- Haversine distance calculation
- Proximity auto-advance (default radius 35 m), manually mark checkpoint complete
- Display next checkpoint's image, title and instructions
- Progress counter/list
- Missing/invalid coordinate filtering and image fallback
- No external JS dependencies

## Important
- Checkpoints must be field-surveyed; no campus coordinates are included as verified.
- HTTPS required for browser geolocation (GitHub Pages is HTTPS).
- Indoor GPS may be unreliable. Indoor checkpointing needs surveyed data, QR/marker, or alternative.
- Module does not connect to Supabase directly. Fetch records through your existing Supabase client/REST code, then call `tracker.setCheckpoints(rows)`.
