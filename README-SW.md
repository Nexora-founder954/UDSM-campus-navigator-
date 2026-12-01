# UDSM Campus Navigator V20 (Integrated)

V20 integrates V18-style map/route/directory/data fetch with the existing V19 live visual checkpoint tracker.

## Install
1. Replace repository `index.html` with this `index.html` and commit.
2. Ensure repository also contains `v19-live-tracking.js` (already committed in your repo according to the review).
3. Supabase project uses the publishable key in this HTML. Never use the secret/service-role key in client code.
4. Refresh GitHub Pages after commit.

## Data assumptions
- `campus_places` and `campus_checkpoints` are read via Supabase REST `select=*`.
- Checkpoint records need coordinate aliases recognized by V19 tracker (`latitude/lat`, `longitude/lng`), plus ID, ordering and display fields as supported.
- Destination-linked checkpoint rows are selected using `place_id`, `campus_place_id`, or `destination_id` matching destination place `id`. Adjust if your schema uses different relation columns.
- Image URLs or public Storage paths supported. Private storage paths will not resolve as public URLs.
- The OSRM route is a preview, not a surveyed campus path. Coordinates, data, GPS and route safety must be validated onsite.
- The tracker panel initializes after the route and uses V19 proximity threshold (35m) and accuracy guard (60m).

## Notes
The package does not include the V19 tracking file itself; retain the previously committed `v19-live-tracking.js` in the same root directory. This integration has not been live-tested against your Supabase schema or campus GPS.
