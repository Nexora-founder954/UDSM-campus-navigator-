# UDSM Campus Navigator 2.1 — Satellite & GPS prototype

A responsive Next.js campus discovery prototype built around MapLibre GL JS.

## What is included
- Responsive student-facing dashboard (Kiswahili / English toggle)
- Satellite imagery layer using Esri World Imagery, with attribution
- 3D building extrusion layer from OpenFreeMap / OpenStreetMap building data where coverage exists
- Browser GPS positioning with high accuracy request and accuracy display
- Searchable campus place directory populated from named OpenStreetMap objects around the Mlimani map focus
- Category filters, destination selection and map fly-to
- Optional in-app pedestrian routing and instruction list via OpenRouteService
- Without an ORS key, a selected destination opens external Google Maps walking directions
- Local admin workspace to add records and import/export JSON
- Supabase schema with RLS and no public write policies
- Verification labels distinguishing official verification from community map data

## Important limitations — read before presenting as a finished service
1. This is a substantial prototype, not a fully verified or production-ready campus navigation service.
2. UDSM-specific official building/room/entrance coordinates and photos have not been supplied in this package. The directory imports named community-mapped OpenStreetMap objects; these are explicitly labelled **not UDSM-verified**. A few initial sample records are marked `needs_review` and should be checked or replaced.
3. Satellite imagery quality and recency vary by location. Esri World Imagery attribution is displayed. Review the provider's current terms and usage conditions before public deployment.
4. 3D building shapes/heights appear only where OpenStreetMap/OpenFreeMap has building geometry and height data. Aerial imagery is not itself a 3D building model. Some mapped buildings may appear as simple extrusions, and unmapped buildings will not appear.
5. Browser GPS requires HTTPS and user permission. Phone GPS accuracy varies; indoor positioning may be weak. The user should follow campus signs and ask campus staff if uncertain.
6. In-app pedestrian routing requires an OpenRouteService API key. Create a restricted key, set provider usage limits, and put it in `.env.local` as `NEXT_PUBLIC_ORS_API_KEY`. Because this key is exposed to the browser, restrict it to your website origin and allowed API/service. Without it, the app opens Google Maps walking directions. No route is guaranteed through locked, private, construction, or inaccessible paths.
7. The Admin Workspace is a local prototype only. It does not authenticate administrators or write directly to Supabase. Do not present it as secure production administration. Implement Supabase Auth and admin-only RLS policies before enabling public deployment.
8. Do not mark any location as `verified` unless UDSM has confirmed its name, pin, entrance, accessibility and details. Do not publish photos without permission and proper credit.

## Run locally
Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Optional in-app walking routes
1. Create an OpenRouteService account and obtain a key under its current terms.
2. Restrict the key to your deployment domain and only the directions service you need.
3. Add `NEXT_PUBLIC_ORS_API_KEY=...` to `.env.local`.
4. Restart the dev server.

## Optional Supabase
1. Create a Supabase project.
2. Run `supabase/schema.sql` in SQL Editor after reviewing it.
3. Add the project URL and publishable/anon key to `.env.local`.
4. Implement and test admin authentication, roles and write policies before connecting write actions.

## Data verification workflow for UDSM review
- Request an authoritative list of colleges, buildings, lecture rooms, halls, offices, services and accessible entrances from the relevant UDSM departments.
- Walk each route and capture coordinates at the actual public entrance, not the building centroid.
- Record the source, verifier, verification date, photo rights/credit, opening hours and accessibility notes.
- Use statuses: `needs_review`, `mapped_unverified`, `verified`.
- Publish only records that have been approved for public display.

## Sources / attribution
- MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/
- Esri World Imagery: https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer
- OpenFreeMap: https://openfreemap.org/
- OpenStreetMap contributors: https://www.openstreetmap.org/copyright
- OpenRouteService: https://openrouteservice.org/
