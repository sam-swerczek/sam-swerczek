-- =============================================
-- Restrict signed-in (non-admin) users to commenting
-- =============================================
-- Anyone can sign in with Google to comment, which gives them the
-- `authenticated` role. Earlier policies let ANY authenticated user create,
-- edit and delete posts, site config, songs and media, read unpublished
-- drafts and hidden comments, and upload or overwrite files in the media
-- storage bucket.
--
-- All admin reads and writes go through the service role key (lib/supabase/
-- admin.ts, mutations.ts, queries.ts), which bypasses RLS, and are gated by
-- verifyAdminAuth(). So these policies are not needed by the admin and are
-- removed. Comment policies stay, scoped to the commenter's own rows, and a
-- commenter may only change the text of their own comment.
--
-- Applied to the production database on 2026-12-06.
-- =============================================

-- posts: public keeps "Public can view published posts"
DROP POLICY IF EXISTS "Authenticated users can create posts" ON public.posts;
DROP POLICY IF EXISTS "Authenticated users can update posts" ON public.posts;
DROP POLICY IF EXISTS "Authenticated users can delete posts" ON public.posts;
DROP POLICY IF EXISTS "Authenticated users can view all posts" ON public.posts;

-- site_config: public keeps "Public can view site config"
DROP POLICY IF EXISTS "Authenticated users can create config" ON public.site_config;
DROP POLICY IF EXISTS "Authenticated users can update config" ON public.site_config;
DROP POLICY IF EXISTS "Authenticated users can delete config" ON public.site_config;

-- songs: public keeps "Public can view active songs"
DROP POLICY IF EXISTS "Authenticated users can manage songs" ON public.songs;

-- media: public keeps "Public can view media"
DROP POLICY IF EXISTS "Authenticated users can upload media" ON public.media;
DROP POLICY IF EXISTS "Authenticated users can update their own media" ON public.media;
DROP POLICY IF EXISTS "Authenticated users can delete their own media" ON public.media;

-- comments: signed-in users see visible comments (public policy) plus their own
DROP POLICY IF EXISTS "Authenticated users can view all comments" ON public.comments;
CREATE POLICY "Users can view their own comments"
  ON public.comments FOR SELECT TO authenticated
  USING (auth.uid() = author_id);

-- comments: a commenter may only edit the text of their own comment
-- (not is_visible, post_id, author fields)
REVOKE UPDATE ON public.comments FROM anon, authenticated;
GRANT UPDATE (content) ON public.comments TO authenticated;

-- storage: only the service role may upload or overwrite files in buckets
DROP POLICY IF EXISTS "Authenticated Upload Access 1ps738_0" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated Upload Access 1ps738_1" ON storage.objects;
