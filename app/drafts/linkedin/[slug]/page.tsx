import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import LinkedInPostPreview from '@/components/drafts/LinkedInPostPreview';
import { getLinkedInDraft, getLinkedInDrafts } from '@/lib/linkedin-drafts';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Drafts are read from the repo at build time; each push rebuilds the preview.
export const dynamic = 'force-static';
export const dynamicParams = false;

export const metadata: Metadata = {
  title: 'LinkedIn draft | Sam Swerczek',
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return getLinkedInDrafts().map((draft) => ({ slug: draft.slug }));
}

export default async function LinkedInDraftPage({ params }: PageProps) {
  const { slug } = await params;
  const draft = getLinkedInDraft(slug);

  if (!draft) {
    notFound();
  }

  return (
    <main className="min-h-screen px-4 pb-24 pt-28">
      <div className="mx-auto max-w-[555px]">
        <Link href="/drafts/linkedin" className="text-sm text-accent-blue hover:underline">
          ← All LinkedIn drafts
        </Link>
        <h1 className="mb-6 mt-3 text-2xl font-bold text-text-primary">{draft.title}</h1>
      </div>
      <LinkedInPostPreview draft={draft} />
    </main>
  );
}
