# Supabase key + V19 adapter (Swahili)

## Supabase credentials
Project URL: `https://jmnwczbunshyaahjrpnw.supabase.co`
Project key: obtain the publishable key (or legacy anon key) from Supabase Project Settings > API / API Keys. Do not use `service_role` / secret key.

## V18
V18's existing index.html has a CONFIG constant near line 19:
```js
const CONFIG={url:"https://jmnwczbunshyaahjrpnw.supabase.co",key:"PASTE_SUPABASE_PUBLISHABLE_OR_ANON_KEY_HERE",bucket:"campus-images"};
```
Replace only the placeholder key with the project's publishable key. Do not add quotation marks beyond the existing ones or expose a service-role key. Commit the edited index.html.

## V19 integration add-on
This add-on includes a helper that fetches `campus_checkpoints` from Supabase REST with select=* and forwards rows to the tracker. It needs an HTML panel:
```html
<div id="v19-panel"></div>
```
Include scripts in this order:
```html
<script src="v19-live-tracking.js"></script>
<script src="v19-supabase-adapter.js"></script>
```
Then use the integration snippet in `v19-integration-snippet.js` in the ZIP, adjusting field mappings if the actual checkpoint table differs. The snippet is a sample; insert into the navigator's script scope after these libraries load.

## Test
- Key is publishable/anon, never service_role.
- RLS must permit read of intended public checkpoint rows; if checkpoints are not public, consider signed-in access and policy design.
- Ensure the `campus_checkpoints` rows have valid coordinate fields. This adapter fetches rows; tracker filters fields and maps aliases.
- Supabase image bucket paths may require public URLs or signed URLs; this adapter only fetches checkpoint row data and does not generate image URLs from storage paths.
