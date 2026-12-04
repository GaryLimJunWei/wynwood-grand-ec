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
