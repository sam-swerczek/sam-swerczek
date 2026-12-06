# LinkedIn drafts

One file per post: `<slug>.md`, where the slug is lowercase words joined by hyphens.

```
---
title: Short name for the draft
date: 2026-12-06
---
The post text exactly as it should appear on LinkedIn.
Plain text only: blank lines become paragraph breaks, links stay as full URLs.
```

Each draft renders at `/drafts/linkedin/<slug>` on Vercel preview deployments and in
local dev, showing how it looks in the feed (cut at "see more") and expanded.
Drafts are never served on production.
