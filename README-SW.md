# UDSM Campus Navigator V22 — Smart Indoor

V22 inaendeleza V21: inarekebisha checkpoint matching scope bug kwa kupitisha selected place kwenye `renderGuidance`, inasimamisha/reset tracker wakati route inabadilika, na inaongeza optional indoor graph route engine (Dijkstra) kwa entrance-to-room path.

## Kuweka GitHub
1. Extract ZIP.
2. Replace `index.html` ya repository kwa hii mpya.
3. Hakikisha `v19-live-tracking.js` ipo root pamoja na `index.html`.
4. Commit kwenye `main` na kisha test GitHub Pages.

## Indoor routing data
V22 husoma optional tables `campus_indoor_nodes` na `campus_indoor_edges`. Tables hizi hazipo kwa lazima kwenye project yako; V22 itafanya kazi ya outdoor/directory hata kama hazipo. Ili indoor turn-by-turn ifanye kazi, data inahitaji:
- node `node_id`, `floor_id`, `node_type` (entrance/waypoint/room), `room_id` kwa destination node.
- entrance node iwe na `is_entrance=true`.
- edge `from_node_id`, `to_node_id`, `distance_m`, `bidirectional`.
- room record iwe na `id` na `floor_id`.

Kabla ya kuunda tables au policies, hakiki types halisi za `campus_floors.id` na `campus_rooms.id`. Usitumie public write policy. Tumia RLS read policy tu ikiwa data ya njia inakusudiwa kuwa public; admin writes ziwe protected.

## Limitations
- Indoor graph route inaonekana tu ikiwa entrance, room node na edges za floor hiyo zimeunganishwa.
- Floor plan inaonyeshwa kama picha ikiwa URL/path ya public ipo; V22 haibuni pixel coordinates wala ramani isiyokuwepo.
- GPS ya kawaida si sahihi kwa kutambua room au floor. Indoor positioning inahitaji surveyed map na teknolojia ya indoor positioning/QR/beacons au check-in points.
- Coordinates, rooms, floors, checkpoints na njia zote zinahitaji kuhakikiwa onsite.
- Supabase publishable key pekee ndiyo inaruhusiwa browser-side; usiweke secret/service-role key.
- Haijathibitishwa live dhidi ya schema yako ya Supabase.
