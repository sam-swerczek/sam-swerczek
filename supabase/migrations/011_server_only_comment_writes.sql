-- =============================================
-- Comment writes go through the API only
-- =============================================
-- Signed-in commenters could insert, edit and delete their own comments
-- directly through the public Supabase API, which skipped the API route's
-- rate limit, content sanitizing and server-side author name/avatar
-- snapshot (so a direct insert could post under any display name).
--
-- The comment API routes now verify auth and ownership, then write with the
-- service role key. Commenters keep read access only: visible comments
-- (public policy) plus their own.
--
-- Apply AFTER the matching app change is deployed.
-- =============================================

DROP POLICY IF EXISTS "Authenticated users can create comments" ON public.comments;
DROP POLICY IF EXISTS "Users can update their own comments" ON public.comments;
DROP POLICY IF EXISTS "Users can delete their own comments" ON public.comments;

REVOKE INSERT, UPDATE, DELETE ON public.comments FROM anon, authenticated;
