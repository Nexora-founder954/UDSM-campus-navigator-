# UDSM Campus Navigator V21 — Indoor Rooms & Floors

V21 builds on the V20 integrated navigator with indoor directory search for room records and floor records, room/building/floor filters, room detail display and an outdoor route handoff to the associated building.

## Files to install
- Replace repository `index.html` with this package's `index.html`.
- Keep `v19-live-tracking.js` in the same repository root. V21 continues using it.

## Tables and assumptions
- `campus_places` and `campus_checkpoints` are required for core outdoor map and V19 tracker.
- `campus_floors` and `campus_rooms` are optional for indoor directory. V21 attempts to load them separately; errors are tolerated.
- Rooms are displayed using flexible aliases (room_name/name/room_number/room_code/code/title). Building and floor labels use building_name/building/place_name and floor_name/floor_number/level/floor/name.
- Outdoor handoff looks for room foreign keys building_id/place_id/campus_place_id or building label matching a campus place name. Adapt those aliases to the actual schema if necessary.
- Indoor room/floor navigation is directory guidance and building handoff, not full indoor GPS positioning. Floor-plan images can be shown if a recognized URL/path field exists.
- If the table relationships/columns differ, mapping will need adjustment. Validate room locations, floor plans, and directions onsite.

## Install from Android
Extract ZIP, replace the GitHub `index.html`, commit to `main`, and ensure `v19-live-tracking.js` is still at repository root.
