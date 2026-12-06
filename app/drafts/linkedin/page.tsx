import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { draftsEnabled, getLinkedInDrafts } from '@/lib/linkedin-drafts';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'LinkedIn drafts | Sam Swerczek',
  robots: { index: false, follow: false },
};

export default function LinkedInDraftsPage() {
  if (!draftsEnabled()) {
    notFound();
  }

  const drafts = getLinkedInDrafts();

  return (
    <main className="min-h-screen px-4 pb-24 pt-28">
      <div className="mx-auto max-w-[555px]">
        <h1 className="mb-6 text-2xl font-bold text-text-primary">LinkedIn drafts</h1>
        {drafts.length === 0 ? (
          <p className="text-text-secondary">No drafts yet.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {drafts.map((draft) => (
              <li key={draft.slug}>
                <Link
                  href={`/drafts/linkedin/${draft.slug}`}
                  className="block rounded-lg border border-gray-700 p-4 hover:border-accent-blue/60"
                >
                  <p className="font-semibold text-text-primary">{draft.title}</p>
                  {draft.date && <p className="text-sm text-text-secondary">For {draft.date}</p>}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
