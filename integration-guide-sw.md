# V19 integration guide (Swahili)

## 1. Files
Upload `v19-live-tracking.js` into the repository root alongside `index.html`. The demo page is only for testing.

## 2. Add the panel to index.html
Add a container in the page where tracking panel should appear:
```html
<section class="card"><div id="v19-panel"></div></section>
```
Load the module near the end of the HTML, before your app integration script:
```html
<script src="v19-live-tracking.js"></script>
```

## 3. Create the tracker
```js
const tracker = new UDSMV19Tracker({container:"#v19-panel",radiusMeters:35,accuracyLimit:60});
```
Keep a reference to `tracker` in scope.

## 4. Feed it Supabase checkpoint records
After your existing Supabase fetch has retrieved checkpoint records:
```js
tracker.setCheckpoints(rows);
```
Rows should contain these fields (mapping configurable):
- `id`: unique ID (key can be changed via `checkpointKey`)
- `name` or `title` or `label`
- `latitude` or `lat`
- `longitude` or `lng`
- `instructions` or `description` or `notes`
- optional `image_url` or `photo_url` or `image`
- optional `sequence` or `sort_order` or `order`

If your columns differ, configure key lists:
```js
const tracker = new UDSMV19Tracker({
  container:"#v19-panel",
  latKeys:["lat"],
  lngKeys:["lng"],
  titleKeys:["checkpoint_name"],
  instructionKeys:["guide_text"],
  imageKeys:["photo_url"],
  orderKeys:["sequence_no"]
});
```
Call `tracker.setCheckpoints(rows)` after fetching.

## 5. Test using Android
1. Commit module file in GitHub.
2. Open GitHub Pages URL using Chrome.
3. Use a test-only checkpoint data set in a safe outdoor test area (not assumed to be UDSM).
4. Allow Location; press Start GPS.
5. Test distances, accuracy warnings, manual mark and Reset.
6. GPS must be allowed and page served over HTTPS. Test in open space; indoor GPS can be inaccurate.

## 6. Security and survey
- Use only Supabase publishable/anon key in browser; NEVER service-role key.
- Protect writes with RLS policies.
- Photos and coordinates should only be published after permission/survey and quality checks.
- A GPS arrival is approximate. The user can manually confirm a checkpoint.
- Auto advance triggers only when GPS accuracy <=60 m and distance <=35 m. Tune after real-world tests.

## 7. Troubleshooting
- Panel absent: verify container selector and script loaded.
- GPS permission denied: Chrome site settings > Location > Allow, reload.
- GPS not found: test outdoors, enable device Location.
- Bad data: inspect column names; set the mapping options above.
- No image: image URL may be missing, inaccessible or incorrect; tracker hides broken images.
