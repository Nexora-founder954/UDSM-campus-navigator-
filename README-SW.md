# UDSM Campus Navigator V21.1 — Bug Fix Edition

V21.1 repairs the checkpoint matching ReferenceError (`p is not defined`) by passing the resolved destination-place record into the visual guidance function.

## Install
1. Replace the repository's `index.html` with this package's `index.html` and commit.
2. Keep `v19-live-tracking.js` in the repository root.
3. Reload GitHub Pages.

## Fixes
- Fixed checkpoint matching scope: the resolved destination place is passed explicitly into renderGuidance.
- Clear route markers, previous route layer/source and old tracker checkpoints before planning a new route.
- Stops and resets V19 progress when a new destination route is planned.
- Retains flexible Supabase fetching for places/checkpoints and optional rooms/floors tables.

## Important validation
- This package has not been live-tested against the Supabase schema or campus GPS.
- Checkpoint records need recognized latitude/longitude aliases and matching place_id/campus_place_id/destination_id relation to the place record's id.
- Outdoor route preview is not a surveyed or official path. Confirm routes onsite.
- Indoor room search remains a directory and building handoff, not indoor GPS positioning.
- Never put a Supabase secret/service-role key in browser code. This package uses the publishable key.
