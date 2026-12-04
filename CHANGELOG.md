# Wynwood Grand EC website — SEO change log

## 2026-12-04 (Fri) ~18:12 SGT — baseline audit + proposed fix (not deployed)
- Confirmed site: https://wynwood-grand-by-gary.bronzyflute6.chatgpt.site/ (Search Console owner emails to Gary + footer CEA R074846G).
- Recorded public baseline in BASELINE.md.
- Proposed (DRAFTED only): homepage <title>, meta description, og:title, og:description and JSON-LD WebPage name/description reworded from "Wynwood Grand EC by CDL | Developer & Sales Enquiries" to "Wynwood Grand EC Buyer’s Guide | Prices, Floor Plans & Launch Dates". Patch: proposed-fix-homepage-title-meta.diff; full patched copy: proposed_index_patched.html.
- State: drafted ✔ / deployed ✘ / verified live ✘ / indexed ✘. No source repo or deploy access found (site hosted on chatgpt.site; Gary's MacBook offline).
- Nothing on the live site was changed.

## 2026-12-04 (Fri) ~19:50 SGT — migrate to GitHub Pages (prepared locally)
- Gary approved (chat) moving the site to GitHub Pages and the new homepage title/description.
- Commit 1 (local dc4e44b): full mirror of https://wynwood-grand-by-gary.bronzyflute6.chatgpt.site/ (7 pages, CSS, JS, images, robots.txt, sitemap.xml). Cloudflare-injected challenge script removed. Sub-pages placed in <slug>/index.html folders (new URLs end in "/"). Root-relative links made relative. canonical / og:url / og:image / hreflang / JSON-LD URLs / sitemap.xml / robots.txt switched to https://garylimjunwei.github.io/wynwood-grand-ec/.
- Commit 2 (local): approved homepage title/meta description/og/JSON-LD change applied.
- Repo GaryLimJunWei/wynwood-grand-ec: NOT created yet — no repo-creation tool on the GitHub connector and gh CLI not logged in.
- State: drafted ✔ / deployed ✘ / verified live ✘ / indexed ✘. Old ChatGPT site untouched.

## 2026-12-05 (Sat) ~03:00 SGT — SEO improvement batch 1 (local commits, not yet published)
- Live site confirmed on GitHub Pages: https://garylimjunwei.github.io/wynwood-grand-ec/ (repo GaryLimJunWei/wynwood-grand-ec, main). Local repo matched live byte-for-byte before this batch.
- Correction: the earlier "plain http:// returns 500" finding was a false result from the audit box’s network proxy (Server: Pingora). Dropped; not a site issue.
- Internal linking:
  - Every English guide page’s "Related buyer guides" now lists all other guides, including Wynwood Grand vs Solano Grand and the Chinese guide (中文买家指南).
  - Homepage "Buyer guides" list: added the Chinese guide.
  - Chinese page: added a "相关买家指南" section linking to the homepage and all English guides.
  - Contextual links added: homepage launch section → showflat/launch-dates guide; homepage location section → Woodlands Drive 17 location guide; homepage residences → prices/floor-plans guide; homepage buyer questions → prices and eligibility guides; prices page → launch-dates guide; showflat page → prices guide; eligibility page → prices guide; location page → vs Solano Grand; vs page → location guide.
  - Visible breadcrumbs (Wynwood Grand EC › page) added on all 6 sub-pages, including Chinese.
- Titles/descriptions (title, meta description, og:title, og:description, JSON-LD WebPage name/description kept in sync):
  - /prices-floor-plans/: "Wynwood Grand Price List & Floor Plans: 3–5 Bedroom Guide"
  - /ec-eligibility-hdb-upgraders/: "Wynwood Grand EC Eligibility: Income Ceiling & HDB Upgraders"
  - /showflat-launch-dates/: "Wynwood Grand Showflat & Launch Dates: E-Application to Booking"
  - /woodlands-drive-17-location/: "Woodlands Drive 17 EC: Wynwood Grand near Woodlands South MRT"
  - /wynwood-grand-vs-solano-grand/: title unchanged (already query-matched); description lightly rewritten.
  - Homepage and Chinese page titles unchanged.
- Content freshness (/showflat-launch-dates/): added the reported price display on 14–15 January 2027 (source: ERA project marketing email to agents, 1 Dec 2026) in the launch paragraph, plus a 3-step reported timeline (e-application 11–27 Dec 2026 · price display 14–15 Jan 2027 · booking 16 Jan 2027) with "Dates subject to developer confirmation."
- Structured data: Person (Gary) enriched with 林俊伟, CEA R074846G and ERA on all pages; homepage adds RealEstateAgent node (name, CEA R074846G, ERA, +65 8952 7700, wa.me/6589527700) and FAQPage built from the 3 visible "Buyer questions"; Chinese page converted to @graph with BreadcrumbList.
- Images: homepage living-room.webp width/height corrected to actual 960×1200 (was 1000×1200), alt made more descriptive; Chinese page courtyard.webp given width/height 1774×887, loading="lazy", descriptive alt.
- sitemap.xml: lastmod 2026-12-05 on all 7 URLs.
- WhatsApp CTAs: unchanged (no new prefilled wording from Gary). Sticky bar unchanged.
- Note: a Google Search Console verification file (google089f5e83242d3181.html) was added to this repo by another run at 02:39 SGT (local a9a79ea = remote 52dbb49). Kept untouched. It returned 404 on the live GitHub Pages URL at first check, then 200 at 02:41 SGT (Pages build caught up).
- State: drafted ✔ / deployed ✘ / verified live ✘ / indexed ✘.
