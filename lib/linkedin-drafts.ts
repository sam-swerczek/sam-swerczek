import fs from 'fs';
import path from 'path';

/**
 * LinkedIn draft previews.
 *
 * Drafts live as Markdown files in content/linkedin-drafts/<slug>.md with a small
 * front matter block (title, date). They are read at build time and rendered at
 * /drafts/linkedin/<slug> so a post can be reviewed formatted before it goes out.
 *
 * Drafts are never served on the production deployment. They show on Vercel
 * preview deployments (one per branch / PR) and in local dev.
 */

export interface LinkedInDraft {
  slug: string;
  title: string;
  date: string | null;
  body: string;
}

const DRAFTS_DIR = path.join(process.cwd(), 'content', 'linkedin-drafts');
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function draftsEnabled(): boolean {
  return process.env.VERCEL_ENV !== 'production';
}

function parseDraft(slug: string, raw: string): LinkedInDraft {
  const text = raw.replace(/\r\n/g, '\n');
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  let body = text;

  if (match) {
    for (const line of match[1].split('\n')) {
      const idx = line.indexOf(':');
      if (idx > 0) {
        const key = line.slice(0, idx).trim();
        const value = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
        meta[key] = value;
      }
    }
    body = match[2];
  }

  return {
    slug,
    title: meta.title || slug,
    date: meta.date || null,
    body: body.trim(),
  };
}

export function getLinkedInDrafts(): LinkedInDraft[] {
  if (!draftsEnabled() || !fs.existsSync(DRAFTS_DIR)) return [];

  return fs
    .readdirSync(DRAFTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''))
    .filter((slug) => SLUG_PATTERN.test(slug))
    .map((slug) => parseDraft(slug, fs.readFileSync(path.join(DRAFTS_DIR, `${slug}.md`), 'utf8')))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}

export function getLinkedInDraft(slug: string): LinkedInDraft | null {
  if (!draftsEnabled() || !SLUG_PATTERN.test(slug)) return null;

  const file = path.join(DRAFTS_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;

  return parseDraft(slug, fs.readFileSync(file, 'utf8'));
}

/** LinkedIn's hard limit for a post's text. */
export const LINKEDIN_CHAR_LIMIT = 3000;

/**
 * Roughly where LinkedIn's feed cuts a post off with "...see more":
 * about three lines or about 210 characters on desktop, whichever comes first.
 */
export function feedPreview(body: string): { text: string; truncated: boolean } {
  const MAX_CHARS = 210;
  const MAX_LINES = 3;
  const lines = body.split('\n');
  const kept: string[] = [];
  let chars = 0;

  for (const line of lines) {
    if (kept.length >= MAX_LINES) break;
    if (chars + line.length > MAX_CHARS) {
      const room = Math.max(MAX_CHARS - chars, 0);
      const cut = line.slice(0, room);
      const lastSpace = cut.lastIndexOf(' ');
      kept.push(lastSpace > 0 ? cut.slice(0, lastSpace) : cut);
      chars = MAX_CHARS;
      break;
    }
    kept.push(line);
    chars += line.length + 1;
  }

  const text = kept.join('\n').trimEnd();
  return { text, truncated: text.length < body.trim().length };
}
