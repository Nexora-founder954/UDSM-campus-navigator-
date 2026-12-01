# UDSM Campus Navigator V16 — Launch Edition

Mobile-first refreshed interface with MapLibre map, OpenStreetMap street tiles, satellite imagery, GPS, search, walking route previews, fallback directions and quick campus directory.

## Publish on GitHub Pages
Upload both `index.html` and `admin.html` to repository root and configure Pages to deploy `main` branch / root folder.

## Notes
The directory and search are not a verified campus survey. Confirm exact room numbers, entrances, accessible paths and routing safety onsite. Public mapping/routing services may be rate limited.

The Admin page is a schema-inspection setup placeholder; no Supabase CRUD is enabled until column definitions and RLS are checked. Never expose a service-role key in browser code.
