-- =============================================
-- Drop published_posts view
-- =============================================
-- The published_posts view (from 001_initial_schema.sql) joined auth.users
-- and returned the author's email as author_email. It was granted to anon,
-- so anyone with the public key could read the author's sign-in email, and
-- it ran as SECURITY DEFINER (bypassing RLS). Supabase's security advisor
-- flagged it as "Exposed Auth Users" and "Security Definer View".
--
-- Nothing in the app queries this view (public pages read from posts
-- directly, and posts' RLS already limits anon to published rows), so it
-- is dropped rather than rewritten.
--
-- Already applied to the production database on 2026-12-06.
-- =============================================

DROP VIEW IF EXISTS public.published_posts;
