'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { togglePostPublished } from '@/lib/supabase/admin';

export default function PublishButton({ postId, slug }: { postId: string; slug: string }) {
  const router = useRouter();
  const [publishing, setPublishing] = useState(false);

  const handlePublish = async () => {
    if (!window.confirm('Publish this post? It will be visible on your blog.')) return;

    setPublishing(true);
    try {
      await togglePostPublished(postId, false);
      router.push(`/blog/${slug}`);
    } catch (error) {
      console.error('Error publishing post:', error);
      alert('Failed to publish post. Please try again.');
      setPublishing(false);
    }
  };

  return (
    <button
      onClick={handlePublish}
      disabled={publishing}
      className="px-3 py-1.5 text-sm font-medium rounded-lg bg-accent-blue text-white hover:opacity-90 transition-opacity disabled:opacity-50"
    >
      {publishing ? 'Publishing…' : 'Publish'}
    </button>
  );
}
