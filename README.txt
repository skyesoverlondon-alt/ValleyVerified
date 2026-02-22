VALLEY VERIFIED — SCALABLE DIRECTORY (AUTO‑ADD + ONE‑CLICK PROMOTION)

WHAT THIS IS
- A “no framework” directory site (static HTML/CSS/JS) with a Netlify‑powered backend:
  - Netlify Forms = public submissions (Add Business + Claim Listing)
  - Netlify Functions = directory API + admin review tools
  - Netlify Blobs = canonical directory storage (persists across deploys)

THE BIG IDEA
- Public users can submit listings.
- Those submissions show up automatically in the directory as “Submitted”.
- Admin can click ONE button (“Approve & Publish”) to promote a submission into the canonical directory.
- Canonical directory lives in Netlify Blobs, so it survives deploys without editing files.

KEY ROUTES
Public:
- /directory.html                Directory (search/filter)
- /biz/<slug>                    Profile pages (via _redirects -> business.html?slug=:splat)
- /add.html                      Add your business (Netlify Form)
- /claim.html?slug=<slug>        Claim a listing (Netlify Form)
- /embed/widget.js               Embeddable widget for other websites

Admin:
- /admin-review.html             Review queue (submissions + claims) + “Approve & Publish”
- /admin.html                    Editor + Export tools + Canonical load/save/seed controls

CANONICAL STORAGE (PERSISTENT)
- Stored in Netlify Blobs:
  Store:  VV_CANONICAL_STORE (default: vv-canonical)
  Key:    businesses
  Value:  { schema_version:"vv-canon-v1", updated_at, items:[...] }

DEPLOY MODES (IMPORTANT)
1) DROP MODE (drag‑and‑drop)
- Works as a static directory using /data/businesses.json
- Forms still collect submissions in the Netlify UI
- BUT: Functions + Blobs won’t be active, so auto‑add and one‑click promotion won’t run.

2) FULL MODE (recommended) — Git‑connected or Netlify CLI deploy
- Functions deploy
- @netlify/blobs dependency installs
- Auto‑Add works (submissions appear as “Submitted”)
- One‑Click Promotion works (Approve & Publish writes into Blobs canonical store)

ENV VARS (see ENV_VARS.txt)
Required for Full Mode:
- NETLIFY_ACCESS_TOKEN
- VV_ADMIN_TOKEN
Optional:
- VV_CANONICAL_STORE

FIRST‑TIME SETUP (FULL MODE)
1) Deploy with Functions enabled (Git‑connected recommended).
2) Set NETLIFY_ACCESS_TOKEN and VV_ADMIN_TOKEN in Netlify env vars.
3) Go to /admin.html and click “Seed Canonical” (or let the directory API auto‑seed on first run).
4) Go to /admin-review.html, paste VV_ADMIN_TOKEN, then Approve & Publish submissions.

NOTES
- This pack keeps the same UI vibe/routes; the backend is just stronger.
- Netlify Blobs supports strong consistency; we use it so promotions appear immediately. (Netlify Blobs docs)
