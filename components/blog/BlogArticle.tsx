import PostContent from '@/components/blog/PostContent';
import TagsList from '@/components/blog/TagsList';
import HeroBackground from '@/components/blog/HeroBackground';
import type { Post } from '@/lib/types';

interface BlogArticleProps {
  post: Pick<Post, 'title' | 'content' | 'tags' | 'featured_image_url' | 'published_at'>;
  /** Date label shown under the title (e.g. the publish date, or "Draft"). */
  dateLabel: string;
}

/**
 * The article body of a blog post: hero header, content and tags.
 * Shared by the public post page and the admin draft preview so both render the same.
 */
export default function BlogArticle({ post, dateLabel }: BlogArticleProps) {
  return (
    <>
      <article>
        <header className="relative pt-16 md:pt-24 mb-16 md:mb-20 text-center">
          <HeroBackground imageUrl={post.featured_image_url} />
          <h1 className="text-4xl font-bold text-text-primary mb-8 leading-tight font-montserrat max-w-4xl mx-auto">
            {post.title}
          </h1>

          {/* Metadata - Centered */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6 text-text-secondary/70">
            <time dateTime={post.published_at || undefined} className="text-sm">
              {dateLabel}
            </time>
            <span className="text-text-secondary/30">•</span>
            <span className="text-sm">Sam Swerczek</span>
          </div>

          {/* Decorative Divider */}
          <div className="mt-12 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-accent-teal/40 to-transparent" />
        </header>

        {/* Article Content */}
        <PostContent content={post.content} />
      </article>

      {/* Decorative Divider */}
      <div className="mt-12 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-accent-teal/40 to-transparent" />

      {/* Tags - Bottom of Article */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex justify-center mt-12 mb-12">
          <TagsList tags={post.tags} />
        </div>
      )}
    </>
  );
}
