# UDSM Campus Navigator V18 (Supabase configured)

Supabase project URL and publishable key are configured in index.html. The REST API is accessed by the page using `/rest/v1/` appended to the project base URL.

**Usalama:** publishable key pekee ndiyo imewekwa. Usitumie `sb_secret`/secret key ndani ya HTML au browser. Kwa kuwa secret key iliwekwa kwenye chat, fikiria ku-rotate/revoke hiyo key kwenye Supabase Settings ikiwa ilikuwa key halisi na unahofia exposure.

Upload `index.html` to the repository root to replace the old V18 entry page. Ensure Supabase RLS policies permit the intended reads for `campus_places` and `campus_checkpoints`. This package is configured but not live-tested against the database.
