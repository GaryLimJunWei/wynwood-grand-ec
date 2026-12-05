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

## 2026-12-05 (Sat) ~03:40 SGT — SEO improvement batch 2 (local draft, not yet published)
- Base: local repo re-synced to origin/main 58f61f3 (fresh `git clone` of github.com/GaryLimJunWei/wynwood-grand-ec; local HEAD reset to 58f61f3). All 14 tracked files matched the live GitHub Pages site byte-for-byte before editing.
- Google SG check (5 Dec 2026, ~03:12 SGT, headless Chrome, google.com gl=sg hl=en, pages 1–2): garylimjunwei.github.io/wynwood-grand-ec did not appear in the top ~20 results for any of the 7 target queries (wynwood grand ec, wynwood grand price, wynwood grand floor plan, wynwood grand showflat, woodlands drive 17 ec, woodlands ec 2026, ec eligibility 2026). Ranking pages are mostly agent/portal project sites with fact sheets, unit-mix tables, dated update logs, FAQs and eligibility/grant detail.
- Content upgrades (only facts checked on CDL, HDB or ERA sources on 5 Dec 2026; no prices added):
  - /prices-floor-plans/: new "What unit types and sizes does Wynwood Grand offer?" section with a unit-mix table (3 Bedroom Deluxe 829 sq ft · 24 units; 3 Bedroom Premium + Study 883–915 · 136; 4 Bedroom Premium 1,066–1,076 · 136; 4 Bedroom Premium + Study 1,163–1,173 · 112; 5 Bedroom Premium 1,313 · 22; total 430). Source: ERA project fact sheet https://97510832-wynwood-grand.eraprojects.sg/fact-sheet. Stale "as of 27 November 2026" price statement updated to 5 December 2026 with the reported price display 14–15 Jan 2027 (ERA project email to agents, 1 Dec 2026).
  - /ec-eligibility-hdb-upgraders/: new "Which EC rules apply to Wynwood Grand: old or new?" (S$16,000 income ceiling vs S$18,000 for sites with tenders closing on/after 24 Aug 2026; 5-year MOP vs 10-year for tenders closed on/after 8 May 2026; HDB eligibility and conditions-after-buying pages; HDB tender award 26 Aug 2025). New "Can you get the CPF Housing Grant for an EC?" table (HDB CPF Housing Grant page). New "How does buying a new EC from a developer work?" 6-step list with 5% option fee and 15% balance downpayment (HDB process page). Upgrader paragraph: HDB 6-month disposal rule for an existing HDB flat.
  - /showflat-launch-dates/: new "What are the steps from e-application to booking?" table (HDB steps matched to reported dates) and "What to prepare before you apply" (HDB pre-application checklist).
  - /woodlands-drive-17-location/: new "The two Woodlands Drive 17 EC sites" table (CDL Divine site awarded 26 Aug 2025, 25,207.2 sq m, est. 420 units; Sim Lian site awarded 20 Jan 2026, 26,979.9 sq m, est. 560 units; HDB tender results). New "Which schools are near Woodlands Drive 17?" list with ERA straight-line distances.
  - Homepage: "Wynwood Grand EC at a glance" project fact-sheet table before "Buyer guides"; reported price display 14–15 January added to the launch-date cards; two new visible "Buyer questions" (unit types and sizes; income ceiling) mirrored in the homepage FAQPage JSON-LD. Contextual link to vs Solano Grand in the developer section.
  - /zh-wynwood-grand-ec/: Chinese unit-mix table (ERA fact sheet); reported price display 14–15 Jan 2027; S$16,000 income ceiling with HDB tender date; stale "截至上述日期" replaced with 2026年12月5日.
  - Visible "Updated" date changed to 5 December 2026 (Chinese: 更新于2026年12月5日) on the 6 changed pages. vs Solano Grand page: favicon links only.
- Internal linking: vs Solano Grand link now in the body text of all other guides (prices, eligibility, showflat, location already since batch 1, homepage, Chinese).
- Speed (Lighthouse 12 lab runs, mobile; PageSpeed Insights API returned 429 daily-quota exceeded):
  - Live before: homepage mobile perf 92–100, LCP 1.0–2.9 s; Chinese mobile perf 89–97, LCP 0.9–2.9 s; best-practices 96 on all pages (console 404 for /favicon.ico); GitHub Pages cache-control max-age=600 (not configurable).
  - Added smaller image variants: courtyard-828.webp (57 KiB) and courtyard-1100.webp (95 KiB) for the hero background (≤760 px / 761–1200 px) and the Chinese page image (srcset/sizes, loading="lazy" removed, fetchpriority="high"); living-room-640.webp (58 KiB) and living-room-828.webp (87 KiB) via srcset. Original courtyard.webp (400 KiB) and living-room.webp (194 KiB) unchanged.
  - Homepage preload split by media query so phones preload only courtyard-828.webp.
  - Favicon: favicon.ico (16/32/48) + favicon.svg + apple-touch-icon.png ("W" on dark green) linked on all 7 pages.
  - Draft after: image bytes on mobile homepage ~595 KiB → ~145 KiB; Chinese page ~401 KiB → ~57 KiB; best-practices 96 → 100.
- Unchanged: all WhatsApp links and wording (static hrefs and JS dialog link identical to live), approved homepage title and description, all sub-page titles/descriptions, sitemap.xml, robots.txt, guide.js, unit-price.js, Google verification file.
- State: drafted ✔ / deployed ✘ / verified live ✘ / indexed ✘. Push prompt: /workspace/wynwood-seo/cloud_prompt_batch2.txt.

## 2026-12-05 (Sat) ~12:30 SGT — SEO improvement batch 3 (drafted; published in this commit)
- Search Console state before this batch (11:50 SGT): home, prices, showflat, location and vs-Solano indexed; eligibility "Crawled - currently not indexed"; Breadcrumbs shown as "Unnamed item" in the rich results test. By ~12:15 SGT the zh page also showed "Submitted and indexed" (crawled 11:49 SGT), so the earlier "URL is unknown" was stale; nothing was wrong with the zh page (200, canonical self, hreflang en-SG/zh-Hans-SG/x-default pair with the homepage, no noindex, in sitemap, linked from the homepage nav + footer and every guide page).
- Breadcrumbs (6 sub-pages + zh): BreadcrumbList now has @id and a name, and each ListItem keeps position + name and gives item as {"@type":"WebPage","@id":URL,"name":...}. Visible breadcrumb markup unchanged. Homepage has no BreadcrumbList (single level).
- EC eligibility page: added an 11-line eligibility checklist; worked example 1 (30-month private-property wait, HDB's own date example plus our calculation for the reported 11–27 Dec 2026 e-application window); worked example 2 (HDB's own CPF Housing Grant example, Mr and Mrs O at S$10,500, extended with the S$16,000 Wynwood Grand ceiling; extra income rows labelled as illustrations); a "common situations" table for HDB upgraders. Every rule cites HDB pages (checked 5 Dec 2026): eligibility, CPF Housing Grant, conditions after buying an EC. No prices added.
- Internal links: in-body links to the eligibility checklist added in the prices, location and vs-Solano guides (homepage, showflat and zh already had them). vs-Solano date stamps changed to "Updated 5 December 2026".
- sitemap.xml: lastmod kept at 2026-12-05 for all 7 URLs (all content changed today); added xhtml:link hreflang alternates (en-SG, zh-Hans-SG, x-default) on the homepage and zh entries.
- style.css: small additions for the checklist list and h3 headings (premium look unchanged). WhatsApp links and sticky bar untouched (URL lists compared against HEAD: identical). Homepage not modified.
- Status: drafted ✔ / deployed — see next entry once verified / verified live — pending / confirmed indexed — pending.

## 2026-12-05 (Sat) ~13:35 SGT — SEO improvement batch 4 (drafted, not yet pushed)
- SERP research (Google Singapore, headless Chrome gl=sg, 5 Dec 2026 ~13:10–13:35 SGT; pages 1–2 for 10 queries): see /workspace/wynwood-seo/serp_gap_batch4.md. Our site did not appear on pages 1–2 for any of the 10 queries.
- New page /ec-payment-schemes-deferred-vs-normal/ (DRAFTED): Deferred vs Normal Payment Scheme, from MND's 8 May 2026 press release and HDB's buying process; whether the May 2026 DPS ban applies to Wynwood Grand (site awarded 26 Aug 2025, so no); buyer checklist; per-S$100,000 arithmetic labelled as not a Wynwood Grand price. FAQPage + BreadcrumbList JSON-LD.
- New page /cdl-executive-condominium-track-record/ (DRAFTED): 11 CDL ECs with homes and completion year (CDL Property Portfolio, Residential, content as at 19 June 2026), next CDL EC sites, Copen Grand and Lumina Grand lease start / vacant possession / TOP dates (CDL construction page as at 1 Dec 2026) with our time calculations labelled. FAQPage + BreadcrumbList JSON-LD.
- New page /wynwood-grand-faq/ (DRAFTED): 18 sourced Q&As (including the Google People-also-ask questions: what happens to an EC after 5 years, the EC vs private condo price gap, is an EC public housing, 2026 income ceilings) (launch dates, price list status, income ceiling, MOP, CPF grant, DPS, completion dates with the source differences, two Woodlands Dr 17 sites, developer) plus a dated "what changed" list. FAQPage + BreadcrumbList JSON-LD.
- /prices-floor-plans/: new "All eight Wynwood Grand layouts compared" table (layout code, bedroom type, sq ft, converted sq m, homes, share of 430) from ERA's project page; link to payment schemes guide.
- Navigation and internal links: three new pages added to the Related buyer guides list on all 5 English guides and the homepage Buyer guides list; homepage developer section links to the CDL record, payment and FAQ pages. Homepage title, description and og tags unchanged (checked against HEAD).
- sitemap.xml: 3 new URLs, lastmod 2026-12-05.
- IndexNow: key file 11cd4ed903d7fd28f74db71af901a2e0.txt at the site root path (content = the key). Ping script: /workspace/wynwood-seo/indexnow_ping.sh (run after the key file is live; submits all sitemap URLs to api.indexnow.org, bing.com and yandex.com).
- Bing Webmaster Tools: feasible (URL-prefix property https://garylimjunwei.github.io/wynwood-grand-ec/, verify by importing the verified Google Search Console property or by a meta tag). Needs Gary's own Microsoft sign-in, so no account created.
- WhatsApp links and sticky bar unchanged on all existing pages (URL lists compared with HEAD: identical). No prices added.
- Status: drafted ✔ / deployed ✘ / verified live ✘ / confirmed indexed ✘.
