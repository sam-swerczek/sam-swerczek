-- Remove write permissions that the anon and authenticated roles never use.
--
-- Every public table has RLS on with SELECT-only policies, so these grants
-- already do nothing today. All writes go through the server with the
-- service role after an admin (or comment-owner) check. Revoking them adds a
-- second lock in case a looser policy is ever added by mistake.
-- TRUNCATE is not checked by RLS at all, so it is revoked too.

REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER
  ON public.posts, public.site_config, public.songs, public.media,
     public.comments, public.post_comment_counts
  FROM anon, authenticated;

-- Column-level UPDATE on comments (from migration 010) is no longer needed;
-- comment edits go through /api/comments with the service role.
REVOKE UPDATE (content) ON public.comments FROM authenticated;
