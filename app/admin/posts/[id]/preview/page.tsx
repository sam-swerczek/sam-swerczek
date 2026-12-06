import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import BlogArticle from '@/components/blog/BlogArticle';
import { getPostById } from '@/lib/supabase/admin';
import { createRouteClient } from '@/lib/supabase/server';
import { isAdminEmail } from '@/lib/auth/admin-allowlist';
import PublishButton from './PublishButton';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Draft preview | Sam Swerczek',
  robots: { index: false, follow: false },
};

/**
 * Admin-only preview of a post (draft or published), rendered exactly like the public post page.
 * The middleware already limits /admin to allow-listed admins; this re-checks as defense in depth
 * because getPostById uses the service-role client.
 */
export default async function PreviewPost({ params }: { params: Promise<{ id: string }> }) {
  const authClient = await createRouteClient();
  const { data: { user } } = await authClient.auth.getUser();

  if (!isAdminEmail(user?.email)) {
    redirect('/admin/login');
  }

  const { id } = await params;

  let post;
  try {
    post = await getPostById(id);
  } catch {
    notFound();
  }

  if (!post) {
    notFound();
  }

  const dateLabel = post.published && post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Draft';

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-yellow-700/60 bg-yellow-900/20 px-4 py-3">
        <p className="text-sm text-yellow-300">
          {post.published ? 'Published post preview' : 'Draft preview: only admins can see this page'}
        </p>
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/posts/${post.id}`}
            className="px-3 py-1.5 text-sm rounded-lg border border-gray-700 text-text-primary hover:bg-background-primary transition-colors"
          >
            Edit
          </Link>
          {post.published ? (
            <Link
              href={`/blog/${post.slug}`}
              className="px-3 py-1.5 text-sm rounded-lg border border-gray-700 text-text-primary hover:bg-background-primary transition-colors"
            >
              View live
            </Link>
          ) : (
            <PublishButton postId={post.id} slug={post.slug} />
          )}
        </div>
      </div>

      <div className="py-8 md:py-12">
        <BlogArticle post={post} dateLabel={dateLabel} />
      </div>
    </div>
  );
}
