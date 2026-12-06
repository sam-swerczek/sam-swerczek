import { feedPreview, LINKEDIN_CHAR_LIMIT, type LinkedInDraft } from '@/lib/linkedin-drafts';

const URL_PATTERN = /(https?:\/\/[^\s]+)/g;

function PostText({ text }: { text: string }) {
  // Render plain text with clickable links, the way LinkedIn does. No HTML is injected.
  const parts = text.split(URL_PATTERN);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a key={i} href={part} className="text-[#0a66c2] font-semibold hover:underline" target="_blank" rel="noopener noreferrer">
            {part}
          </a>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function PostCard({ draft, collapsed }: { draft: LinkedInDraft; collapsed: boolean }) {
  const preview = feedPreview(draft.body);
  const showFold = collapsed && preview.truncated;

  return (
    <article className="w-full max-w-[555px] rounded-lg border border-[#e0dfdc] bg-white text-[#191919] shadow-sm">
      <header className="flex items-start gap-2 px-4 pt-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0a66c2] to-[#378fe9] text-sm font-semibold text-white">
          SS
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Sam Swerczek</p>
          <p className="text-xs text-[#666]">Draft preview</p>
          <p className="text-xs text-[#666]">Not posted</p>
        </div>
      </header>

      <div className="whitespace-pre-wrap break-words px-4 pb-2 pt-3 text-sm leading-5">
        <PostText text={showFold ? preview.text : draft.body} />
        {showFold && <span className="text-[#666]">…see more</span>}
      </div>

      <footer className="mx-4 flex justify-between border-t border-[#e0dfdc] py-1 text-xs font-semibold text-[#666]">
        {['Like', 'Comment', 'Repost', 'Send'].map((action) => (
          <span key={action} className="px-2 py-2">
            {action}
          </span>
        ))}
      </footer>
    </article>
  );
}

export default function LinkedInPostPreview({ draft }: { draft: LinkedInDraft }) {
  const chars = draft.body.length;
  const words = draft.body.split(/\s+/).filter(Boolean).length;
  const overLimit = chars > LINKEDIN_CHAR_LIMIT;

  return (
    <div className="mx-auto flex max-w-[555px] flex-col gap-8">
      <div className="text-sm text-text-secondary">
        <p>
          {draft.date ? `For ${draft.date} · ` : ''}
          {words} words ·{' '}
          <span className={overLimit ? 'text-red-400 font-semibold' : ''}>
            {chars.toLocaleString()} / {LINKEDIN_CHAR_LIMIT.toLocaleString()} characters
          </span>
        </p>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">In the feed</h2>
        <PostCard draft={draft} collapsed />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-text-secondary">After “see more”</h2>
        <PostCard draft={draft} collapsed={false} />
      </section>
    </div>
  );
}
