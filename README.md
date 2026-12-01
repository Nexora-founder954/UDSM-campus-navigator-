# V17 Admin Studio (replacement admin.html)
Replace the existing repository `admin.html` with this one and commit. It provides Supabase JS v2 client connection, email/password sign-in, allow-list checking (`admin_users.user_id`), generic JSON read/insert/update/delete across the project tables, and simple column=value filtering.

Use project URL and publishable/anon key only. Never put service-role keys in frontend code. RLS policies must restrict writes to authenticated allow-listed administrators. Frontend allow-list check alone is not security. CRUD relies on the actual schema and looks for a primary key named `id` or ending in `_id` for update/delete. Review policies, backup records and test with a non-admin account before real use.
