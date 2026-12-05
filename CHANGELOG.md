# Wynwood Grand EC website — SEO change log

## 2026-12-04 (Fri) ~18:12 SGT — baseline audit + proposed fix (not deployed)
- Confirmed site: the previous ChatGPT Sites host (Search Console owner the Search Console owner emails + footer the CEA registration number).
- Recorded public baseline in BASELINE.md.
- Proposed (DRAFTED only): homepage <title>, meta description, og:title, og:description and JSON-LD WebPage name/description reworded from "Wynwood Grand EC by CDL | Developer & Sales Enquiries" to "Wynwood Grand EC Buyer’s Guide | Prices, Floor Plans & Launch Dates". Patch: proposed-fix-homepage-title-meta.diff; full patched copy: proposed_index_patched.html.
- State: drafted ✔ / deployed ✘ / verified live ✘ / indexed ✘. No source repo or deploy access found (site hosted on chatgpt.site; the site owner’s laptop offline).
- Nothing on the live site was changed.

## 2026-12-04 (Fri) ~19:50 SGT — migrate to GitHub Pages (prepared locally)
- The site owner approved (chat) moving the site to GitHub Pages and the new homepage title/description.
- Commit 1 (local dc4e44b): full mirror of the previous ChatGPT Sites host (7 pages, CSS, JS, images, robots.txt, sitemap.xml). Cloudflare-injected challenge script removed. Sub-pages placed in <slug>/index.html folders (new URLs end in "/"). Root-relative links made relative. canonical / og:url / og:image / hreflang / JSON-LD URLs / sitemap.xml / robots.txt switched to https://garylimjunwei.github.io/wynwood-grand-ec/.
- Commit 2 (local): approved homepage title/meta description/og/JSON-LD change applied.
- Repo the GitHub Pages repository: NOT created yet — no repo-creation tool on the GitHub connector and gh CLI not logged in.
- State: drafted ✔ / deployed ✘ / verified live ✘ / indexed ✘. Old ChatGPT site untouched.

## 2026-12-05 (Sat) ~03:00 SGT — SEO improvement batch 1 (local commits, not yet published)
- Live site confirmed on GitHub Pages: https://garylimjunwei.github.io/wynwood-grand-ec/ (repo the GitHub Pages repository, main). Local repo matched live byte-for-byte before this batch.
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
- Structured data: the Person schema node enriched with , the CEA registration number and ERA on all pages; homepage adds RealEstateAgent node (name, the CEA registration number, ERA, +65 8952 7700, wa.me/6589527700) and FAQPage built from the 3 visible "Buyer questions"; Chinese page converted to @graph with BreadcrumbList.
- Images: homepage living-room.webp width/height corrected to actual 960×1200 (was 1000×1200), alt made more descriptive; Chinese page courtyard.webp given width/height 1774×887, loading="lazy", descriptive alt.
- sitemap.xml: lastmod 2026-12-05 on all 7 URLs.
- WhatsApp CTAs: unchanged (no new prefilled wording from the site owner). Sticky bar unchanged.
- Note: a Google Search Console verification file (google089f5e83242d3181.html) was added to this repo by another run at 02:39 SGT (local a9a79ea = remote 52dbb49). Kept untouched. It returned 404 on the live GitHub Pages URL at first check, then 200 at 02:41 SGT (Pages build caught up).
- State: drafted ✔ / deployed ✘ / verified live ✘ / indexed ✘.

## 2026-12-05 (Sat) ~03:40 SGT — SEO improvement batch 2 (local draft, not yet published)
- Base: local repo re-synced to origin/main 58f61f3 (fresh `git clone` of the GitHub Pages repository; local HEAD reset to 58f61f3). All 14 tracked files matched the live GitHub Pages site byte-for-byte before editing.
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
- Bing Webmaster Tools: feasible (URL-prefix property https://garylimjunwei.github.io/wynwood-grand-ec/, verify by importing the verified Google Search Console property or by a meta tag). Needs the site owner’s Microsoft sign-in, so no account created.
- WhatsApp links and sticky bar unchanged on all existing pages (URL lists compared with HEAD: identical). No prices added.
- Status: drafted ✔ / deployed ✔ (origin df51a6d, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending (3 new URLs still unknown to Google).

## 2026-12-05 (Sat) 13:37 SGT — SEO batch 4 deployed and verified live
- Origin main is df51a6d, committed 13:36:25 SGT. GitHub Pages last-modified on all checked URLs: 13:36:44 SGT.
- Live curl (13:37 SGT): all 10 pages, sitemap.xml and the IndexNow key file return 200.
 - Homepage: title unchanged; links to the 3 new guides present; sticky WhatsApp bar and 5 wa.me links intact (match local).
 - /prices-floor-plans/: eight-layout table and payment-schemes link present; 3 WhatsApp links intact.
 - /ec-payment-schemes-deferred-vs-normal/, /cdl-executive-condominium-track-record/, /wynwood-grand-faq/: new headings present; sticky bar and 3 WhatsApp links each intact.
 - Remaining 5 existing guides (eligibility, showflat, location, vs-Solano, zh): 200, WhatsApp links match local, sticky bar present.
 - sitemap.xml lists 10 URLs including the 3 new pages.
 - /11cd4ed903d7fd28f74db71af901a2e0.txt returns the key itself (32 bytes).
- IndexNow ping at 13:37 SGT (all 10 sitemap URLs): api.indexnow.org HTTP 202, bing.com/indexnow HTTP 200, yandex.com/indexnow HTTP 202. Key file verified 200 first.
- submit_sitemap at 13:37:18 SGT (API lastSubmitted 2026-12-05T05:37:18.258Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url at 13:37 SGT:
 - /prices-floor-plans/: Submitted and indexed (PASS). Last crawl still 11:45 SGT, so the eight-layout table is not yet confirmed in the index. Breadcrumbs still shown as "Unnamed item" from that earlier crawl.
 - /ec-payment-schemes-deferred-vs-normal/: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=HiDy1z-ruqlQKLxWCw8JPw
 - /cdl-executive-condominium-track-record/: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=ZJM47aEqCaAiXu-njveWOA
 - /wynwood-grand-faq/: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=JHHjCnYEmckX5MPYuDfhOA
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — prices page still indexed from the pre-batch-4 crawl; the 3 new URLs need a Request indexing in the Search Console UI.

## 2026-12-05 (Sat) ~13:52 SGT — SEO improvement batch 5 (drafted, not yet pushed)
- Cycle check (13:48–13:50 SGT): inspect_url on the 3 new guides still "URL is unknown to Google". Prices page still "Submitted and indexed" (PASS), last crawl 11:45 SGT (before the batch 4 layout table). Sitemap lastSubmitted 13:37:18 SGT, still pending, 0 errors, 0 warnings. Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query or by page, and no rows for the site as a whole (no country filter). No clicks or impressions recorded yet; the property is new and finalized data also lags 2–3 days.
- Entity signals (DRAFTED): Person JSON-LD on all 10 pages is now @type Person + RealEstateAgent, with sameAs links to an Instagram profile, TikTok (a TikTok profile) and rednote (profile 6adeecd10000000013021ca7), the CEA registration number, and worksFor ERA Realty Network Pte Ltd (licence L3002382K). WebSite JSON-LD kept its name and url, and now also has inLanguage, publisher and author pointing at the same Person. Homepage existing the previous agent schema node RealEstateAgent node also received the sameAs links; Person gained telephone and WhatsApp ContactPoint already present on that node.
- Visible "the social-profile footer" row added to the footer of all 9 English pages, and a matching footer (with "关注") added to the Chinese page, which previously had no footer. Links use rel="me". Small CSS for the row; premium look kept (footer typography unchanged).
- Sub-page titles and meta descriptions tightened for click-through against the 5 Dec SERP titles in serp_gap_batch4.md (dates, "2026", 8 layouts / 430 homes, DPS, CDL’s 11 ECs). Homepage title and description unchanged (checked). Chinese title and description unchanged. vs-Solano title unchanged. WhatsApp links unchanged on all 10 pages (compared with HEAD). No prices added. JSON-LD validated (parses; Person has three sameAs URLs and the CEA number).
- Status: drafted ✔ / deployed ✔ (origin a180d23, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.

## 2026-12-05 (Sat) 13:56 SGT — SEO batch 5 deployed and verified live
- Origin main is a180d23, committed 13:55:14 SGT. GitHub Pages last-modified on all 10 pages: 13:55:36 SGT.
- Live curl (13:56 SGT): all 10 pages return 200.
 - Footer: "the social-profile footer" (or "关注" on the Chinese page) with Instagram, TikTok and rednote links present on every page.
 - Schema: JSON-LD parses on all 10 pages; Person is Person + RealEstateAgent with three sameAs profile links and the CEA registration number; WebSite has name and url.
 - Homepage title unchanged. New sub-page titles are live (e.g. prices "Wynwood Grand Floor Plans (2026): 8 Layouts, 430 Homes").
 - Visible WhatsApp links match the pre-batch-5 markup; sticky enquiry bar present on all 10 pages. (Homepage source has one extra wa.me URL inside Person JSON-LD ContactPoint; not a visible-button change.)
- IndexNow ping at 13:56 SGT (key file 200; all 10 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 13:56:08 SGT (API lastSubmitted 2026-12-05T05:56:08.015Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl.

## 2026-12-05 (Sat) ~14:20 SGT — SEO improvement batch 6 (drafted, not yet pushed)
- Cycle check (14:16–14:17 SGT): inspect_url on the 3 batch 4 pages still "URL is unknown to Google". Homepage still "Submitted and indexed" (PASS), last crawl 2026-12-04T19:01:14Z (5 Dec 03:01 SGT), which is before batches 2–5. Sitemap lastSubmitted 13:56:08 SGT, still pending, 0 errors, 0 warnings. Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query or by page, and no rows for the site as a whole (no country filter). No clicks or impressions recorded yet; the property is new and finalized data also lags 2–3 days.
- Long-tail SERP spot check (Google, gl=sg, hl=en, pws=0, 14:16 SGT): the site is not in the organic results for "wynwood grand ec eligibility", "wynwood grand deferred payment scheme", "wynwood grand ec faq", or "cdl executive condominium track record".
- Chosen action (different from batch 4 content and batch 5 author schema): HTML sitemap / hub plus stronger contextual internal links, so already-indexed pages can pass crawl equity to the 3 still-unknown guides. Technical/speed was a weaker pick this cycle (images already have width/height, srcset and loading=lazy; og:image is already present on every page; no third-party font preconnect is needed).
- New page /buyer-guides/: lists all 10 existing pages with short blurbs already used on the site. JSON-LD WebPage + BreadcrumbList + ItemList. Canonical, og:image and the same Person/WebSite graph as the other guides. Footer marks "All buyer guides" as the current page. No new prices or unverified facts.
- Contextual in-body links with descriptive anchors:
 - eligibility → payment schemes (after the showflat sentence, and on "Ask for the payment schedule");
 - showflat → payment schemes (after the eligibility sentence);
 - location → CDL’s EC track record (after the project-name-and-developer sentence);
 - vs-Solano → CDL’s EC track record and payment schemes (after the eligibility sentence);
 - zh page → payment schemes (English) after the existing deferred-payment sentence, and the 3 new English guides plus the hub in 相关买家指南.
- Footer "All buyer guides" (zh: 全部买家指南（英文）) on every page. Homepage adds "See all buyer guides in one list" after the buyer-guides list. English related-lists gain a hub item. sitemap.xml now lists 11 URLs (new lastmod 2026-12-05). Small CSS for the sitemap list.
- Homepage title and description unchanged (checked). Visible WhatsApp <a href="https://wa.me..."> anchors unchanged on all existing pages (compared with HEAD). The new hub page uses the same sticky enquiry bar and WhatsApp pattern as the other English guides. JSON-LD validated on all 11 pages.
- Status: drafted ✔ / deployed ✔ (origin d0a0dd7, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) 14:23 SGT — SEO batch 6 deployed and verified live
- Origin main is d0a0dd7, committed 14:21:48 SGT. GitHub Pages last-modified on all 11 pages and sitemap.xml: 14:22:12 SGT.
- Live curl (14:23 SGT): all 11 pages and sitemap.xml return 200. Live HTML matches the local batch 6 files.
 - /buyer-guides/ is live: “All pages on this site” lists all 10 existing guides; sticky enquiry bar, the social-profile footer row and WhatsApp links are present.
 - Contextual links are live: eligibility and showflat → payment schemes; location → CDL’s EC track record; vs-Solano → CDL’s EC track record and payment schemes; zh page → payment schemes (English) in the body, plus the 3 new English guides and the hub in 相关买家指南; homepage “See all buyer guides in one list”; footer “All buyer guides” (zh: 全部买家指南（英文）) on every page.
 - Homepage title unchanged: “Wynwood Grand EC Buyer’s Guide | Prices, Floor Plans & Launch Dates”. Visible WhatsApp links match local on all 11 pages; sticky enquiry bar present on all 11.
 - sitemap.xml lists 11 URLs, including /buyer-guides/.
- IndexNow ping at 14:23 SGT (key file 200; all 11 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 14:23:12 SGT (API lastSubmitted 2026-12-05T06:23:12.221Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url /buyer-guides/ at 14:23 SGT: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=XF4gv1KJG6XVUelmphZtZw
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (hub is new).


## 2026-12-05 (Sat) ~14:40 SGT — SEO batch 7 (drafted, not yet pushed)
- Instruction (2:38–2:40pm SGT): remove the salesperson’s name, CEA number and ERA/agency details from everything visitors can see, including schema. Do not keep a compliance footer line. Keep the WhatsApp number and wa.me links, with neutral labels. Do not claim this is the official CDL website. The URL stays as it is for now.
- Visible text, titles, meta descriptions, og/twitter tags, button labels, bylines and the previous social-profile footer row (and its profile links) now use neutral project branding: “Wynwood Grand EC” and “Developer: City Developments Limited (CDL)”. The line “Independent buyer’s guide. Not the official CDL website.” is in the footer of every page (Chinese equivalent on the zh page). No CDL logos were added. Homepage hero already named CDL as the developer and is otherwise unchanged. Homepage `<title>` unchanged.
- JSON-LD: Person/RealEstateAgent author blocks and sameAs profile links removed. WebSite publisher is now an Organization named “Wynwood Grand EC Buyer Guide” (not CDL). Breadcrumb, FAQPage, ItemList and WebPage schema kept; the FAQ item about who publishes the guide was rewritten to match the visible text.
- WhatsApp: number +65 8952 7700 and wa.me links still work. Prefills and labels no longer use the previous name (labels such as “WhatsApp us for enquiries”). Sticky enquiry bar kept on existing pages; 404.html has a single WhatsApp button (no dialog).
- New public 404.html (noindex) with the same disclaimer, developer line and WhatsApp number. README.md rewritten for the public repo. This CHANGELOG’s earlier entries were redacted so the public file has no remaining name/handle hits outside github.io host URLs.
- No prices or other project facts were changed. Premium look kept.
- Status: drafted ✔ / deployed ✔ (origin 2d9b3a2, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) 14:47 SGT — SEO batch 7 deployed and verified live
- Origin main is 2d9b3a2, committed 14:46:13 SGT. GitHub Pages last-modified on all 11 pages, 404.html and sitemap.xml: 14:46:35 SGT.
- Live curl (14:47 SGT): all 11 pages, /404.html and sitemap.xml return 200. Live homepage HTML matches the local batch 7 file. Homepage title unchanged.
  - /404.html returns 200. A missing path returns HTTP 404 with the custom 404 body (“Page not found”, the disclaimer, the CDL developer line, and a WhatsApp button).
  - Footer on every checked page includes “Developer: City Developments Limited (CDL)” (zh: 发展商：城市发展集团（CDL）) and “Independent buyer’s guide. Not the official CDL website.” (Chinese equivalent on the zh page). The previous social-profile footer row is gone.
  - After masking github.io host URLs: the salesperson’s name, Chinese name, CEA registration number and agency legal name are not in the live HTML. The only “Lim” substring is inside “City Developments Limited”. “ERA” remains only as source citations (project fact sheet, project email to agents, location page, eraprojects.sg links) — not as agency branding.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar is present on all 11 pages and on 404.html. Labels are the neutral “WhatsApp us for enquiries” wording.
  - sitemap.xml still lists 11 URLs (404 is noindex and is not in the sitemap).
- IndexNow ping at 14:47 SGT (key file 200; all 11 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 14:47:18 SGT (API lastSubmitted 2026-12-05T06:47:18.860Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) ~14:56 SGT — SEO batch 8 (drafted, not yet pushed)
- Cycle check (14:51–14:54 SGT): the 3 batch 4 pages are now Submitted and indexed (PASS). Last crawls: payment schemes 14:27:16 SGT, FAQ 14:31:39 SGT, CDL track record 14:32:09 SGT (all after the 2:24pm Request indexing, and all before the 14:47 SGT debrand). Breadcrumbs rich results PASS, with named items. Canonicals match. /buyer-guides/ is still “URL is unknown to Google”. Sitemap lastSubmitted 14:47:18 SGT, still pending, 0 errors, 0 warnings.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query or by page. Site-wide total (no country filter) returned 0 clicks and 0 impressions. Too early to tell on rankings; finalized data also lags 2–3 days.
- Long-tail SERP spot check (Google, gl=sg, hl=en, pws=0, 14:52–14:54 SGT): the site is not in the first-page organic results for “wynwood grand deferred payment scheme”, “wynwood grand ec faq”, “cdl executive condominium track record” or “wynwood grand ec eligibility”. Competitors occupy those results (for example wynwoodgrands.com.sg, mychoicehomez.com, homy.sg). Two further queries (“wynwood grand ec balloting”, “wynwood grand application process”) returned no usable result list in this check (thin/empty dumps).
- Chosen action (different from batches 4–7): a new question page at /wynwood-grand-ec-application-process/ targeting the application-process / balloting gap. Facts are limited to HDB’s six-step “Process for Buying an Executive Condominium” (checked 5 December 2026), the reported e-application / price-display / booking dates already cited from agent marketing and ERA’s 1 December 2026 project email, and CDL’s Q1 2027 launch target. The page states clearly that HDB leaves balloting vs walk-in selection to the developer, and that a ballot method or ballot date has not been published on the CDL or HDB pages cited. No new prices. FAQPage plus WebPage, BreadcrumbList and the existing WebSite publisher Organization (“Wynwood Grand EC Buyer Guide”, not CDL). No Person/author schema and no social links.
- Wired into sitemap.xml (now 12 URLs), the /buyer-guides/ hub, the homepage buyer-guides list, English related-lists, the Chinese related list, and contextual links from the showflat guide and the FAQ dates answer. Footer disclaimer and CDL developer line match the rest of the site. WhatsApp number remains +65 8952 7700, with a neutral prefill and “WhatsApp us for enquiries” labels. Homepage title unchanged.
- Status: drafted ✔ / deployed ✔ (origin 74f2fb8, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) 14:59 SGT — SEO batch 8 deployed and verified live
- Origin main is 74f2fb8, committed 14:58:26 SGT. GitHub Pages last-modified on all 12 pages and sitemap.xml: 14:58:47 SGT.
- Live curl (14:59 SGT): all 12 pages and sitemap.xml return 200. Live homepage and /wynwood-grand-ec-application-process/ HTML match the local batch 8 files. Homepage title unchanged.
  - The new application-process page is live, with HDB’s six buying steps, the “Will Wynwood Grand have a ballot?” section, reported dates, the disclaimer, the CDL developer line, sticky enquiry bar and WhatsApp links.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 12 pages.
  - After masking github.io host URLs: the live HTML of the 12 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml lists 12 URLs, including /wynwood-grand-ec-application-process/.
- IndexNow ping at 14:59 SGT (key file 200; all 12 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 14:59:10 SGT (API lastSubmitted 2026-12-05T06:59:10.365Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url /wynwood-grand-ec-application-process/ at 14:59 SGT: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=I930QFZNCI4h7HuaTrwCSQ
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the new page is unknown to Google; expected).



## 2026-12-05 (Sat) ~15:25 SGT — SEO batch 9 (drafted, not yet pushed)
- Cycle check (15:21–15:24 SGT): /buyer-guides/ and /wynwood-grand-ec-application-process/ are still “URL is unknown to Google”. Homepage is still Submitted and indexed; last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT (before batches 2–8 and the 14:47 SGT debrand). Sitemap lastSubmitted 14:59:10 SGT, still pending, 0 errors, 0 warnings.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query or by page. Site-wide total (no country filter) returned 0 clicks and 0 impressions. Too early to tell on rankings; finalized data also lags 2–3 days.
- Long-tail SERP spot check (Google, gl=sg, hl=en, pws=0, 15:22 SGT): the site is not in the first-page organic results for “wynwood grand deferred payment scheme”, “wynwood grand ec faq”, “wynwood grand ec eligibility” or “wynwood grand application process”. Competitors occupy those results (for example wynwoodgrands.com.sg, mychoicehomez.com, homy.sg, ainewlaunch, hdbec.sg).
- Local Lighthouse (15:23–15:24 SGT, simulated throttling, pages served from localhost): mobile performance 1.0, LCP 1.7s (already uses the 828 px hero). The CSS default for viewports wider than 1200 px still pointed at courtyard.webp (1,774×887, 410 KB). That is the remaining LCP risk this batch addresses. No webfonts are loaded (the stylesheet names DM Sans and Baskervville but falls back to Arial/Georgia); no Google Fonts were added.
- Chosen action (different from batches 4–8): an image SEO pass plus a hero LCP fix. The five used image files are renamed to descriptive filenames (wynwood-grand-ec-courtyard-concept-1100.webp / -828.webp and wynwood-grand-ec-living-room-concept.webp / -828 / -640). The unused 410 KB courtyard.webp master is no longer referenced and is removed, along with the old short filenames. The hero default and the min-width 761 px preload now use the 1100 px file (95 KiB). All pages: og:image points at the 1100 px file, with og:image:width 1100, og:image:height 550, and a more specific og:image:alt. Homepage living-room alt and the Chinese courtyard alt are more descriptive. New image-sitemap.xml (homepage courtyard + living-room; Chinese page courtyard-828) is listed in robots.txt alongside the existing URL sitemap. Homepage title unchanged. WhatsApp remains +65 8952 7700. No agent name, CEA number, ERA branding, Person/author schema or social links. Footer still shows the CDL developer line and the independent-guide disclaimer.
- Status: drafted ✔ / deployed ✔ (origin 7acbcb5, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) 15:31 SGT — SEO batch 9 deployed and verified live
- Origin main is 7acbcb5, committed 15:29:47 SGT. GitHub Pages last-modified on all 12 pages, style.css, sitemap.xml, image-sitemap.xml and robots.txt: 15:30:08 SGT.
- Live curl (15:30 SGT): all 12 pages, sitemap.xml, image-sitemap.xml and robots.txt return 200. Homepage title unchanged.
  - Hero CSS uses wynwood-grand-ec-courtyard-concept-1100.webp by default (and the 828 variant at max-width 760 px). Homepage preload and og:image also point at the 1100 file (og:image:width 1100, og:image:height 550).
  - Every referenced image URL returns 200: the five descriptive webp files, favicon.ico, favicon.svg and apple-touch-icon.png. The six old short filenames (courtyard.webp, courtyard-1100.webp, courtyard-828.webp, living-room.webp, living-room-828.webp, living-room-640.webp) return 404, as intended after the rename.
  - robots.txt lists both sitemap.xml and image-sitemap.xml. sitemap.xml still lists 12 page URLs. image-sitemap.xml lists the homepage courtyard and living-room images and the Chinese-page courtyard-828 image.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 12 pages. Footer still shows the CDL developer line and the independent-guide disclaimer.
  - After masking github.io host URLs: the live HTML of the 12 pages, style.css, sitemap.xml, image-sitemap.xml and robots.txt have no remaining name or registration-number hits.
- IndexNow ping at 15:31 SGT (key file 200; all 12 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 15:30:55 SGT (API lastSubmitted 2026-12-05T07:30:55.692Z) for sitemap.xml: HTTP 204, 0 errors, 0 warnings, isPending true.
- submit_sitemap at 15:30:56 SGT (API lastSubmitted 2026-12-05T07:30:56.035Z) for image-sitemap.xml: HTTP 204, 0 errors, 0 warnings, isPending true.
- Nothing broken found in the live checks. No fix prompt needed.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) ~15:55 SGT — SEO batch 10 (drafted, not yet pushed)
- Cycle check (15:49–15:52 SGT): /buyer-guides/ and /wynwood-grand-ec-application-process/ are still “URL is unknown to Google”. Homepage is still Submitted and indexed; last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT (before batches 2–9 and the 14:47 SGT debrand). Both sitemaps lastSubmitted 15:30:55–15:30:56 SGT, still pending, 0 errors, 0 warnings.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query or by page. Site-wide total (no country filter) returned 0 clicks and 0 impressions. Too early to tell on rankings; finalized data also lags 2–3 days.
- SERP spot check (Google, gl=sg, hl=en, pws=0, 15:51 SGT): the site is not in the first-page organic results for “wynwood grand mop”, “wynwood grand ec privatisation”, “wynwood grand nearby schools” or “wynwood grand application process”. Competitors occupy those results (for example thewynwoodgrand.sg, wynwoodgrands.com.sg, propertynet.sg, wynwoodgrand-ec.com, hdbec.sg, mychoicehomez.com, homy.sg).
- Chosen action (not image or speed work; different from batches 4–9): (a) a new question page at /wynwood-grand-ec-mop-privatisation/ targeting the MOP / privatisation SERP gap, plus (b) an enriched Organization node for the independent guide brand and an ApartmentComplex node for the project (verified facts only). The MOP page uses HDB’s five-year vs ten-year rule, HDB’s 10-year / 15-year citizenship windows, and HDB’s award of the Woodlands Drive 17 site to CDL Divine Pte. Ltd. on 26 August 2025 (all checked 5 December 2026). It states clearly that the MOP is counted from TOP and that no TOP date has been published on the cited official pages, so no calendar end date is given. No new prices. Sources: HDB conditions after buying an EC, HDB finding an EC, and HDB’s 26 August 2025 tender result. FAQPage plus WebPage, BreadcrumbList, the guide Organization and the project ApartmentComplex. No Person/author schema and no social links.
- Wired into sitemap.xml (now 13 URLs), the /buyer-guides/ hub, the homepage buyer-guides list, English related-lists, the Chinese related list, and contextual links from the eligibility guide and the FAQ MOP answers. Footer disclaimer and CDL developer line match the rest of the site. WhatsApp number remains +65 8952 7700, with a neutral prefill and “WhatsApp us for enquiries” labels. Homepage title unchanged.
- Sitewide JSON-LD (all 13 pages): WebSite publisher now points at Organization @id “Wynwood Grand EC Buyer Guide” (url, description; not CDL; no sameAs). ApartmentComplex “Wynwood Grand” uses Woodlands Drive 17, developer City Developments Limited, 99-year leasehold in the description, and 430 homes from the ERA fact sheet already used on the site.
- Status: drafted ✔ / deployed ✔ (origin 5c53f15, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) 15:57 SGT — SEO batch 10 deployed and verified live
- Origin main is 5c53f15, committed 15:56:56 SGT. GitHub Pages last-modified on all 13 pages and sitemap.xml: 15:57:16 SGT.
- Live curl (15:57 SGT): all 13 pages and sitemap.xml return 200. Live homepage and /wynwood-grand-ec-mop-privatisation/ HTML match the local batch 10 files. Homepage title unchanged.
  - The new MOP and privatisation page is live, with HDB’s five-year vs ten-year rule, the 10-year / 15-year citizenship windows, the 26 August 2025 award date, a statement that no TOP date has been published so no calendar end date is given, the disclaimer, the CDL developer line, sticky enquiry bar and WhatsApp links.
  - JSON-LD on all 13 pages parses. Each page has one Organization node for the independent guide brand (“Wynwood Grand EC Buyer Guide”) and one ApartmentComplex node for the project. No Person/author schema. WebSite publisher is not CDL.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 13 pages.
  - After masking github.io host URLs: the live HTML of the 13 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml lists 13 URLs, including /wynwood-grand-ec-mop-privatisation/.
- IndexNow ping at 15:57 SGT (key file 200; all 13 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 15:57:43 SGT (API lastSubmitted 2026-12-05T07:57:43.477Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url /wynwood-grand-ec-mop-privatisation/ at 15:57 SGT: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=rBcR7w12Y2FWtptvTKq78w
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the new page is unknown to Google; expected).


## 2026-12-05 (Sat) ~16:20 SGT — SEO batch 11 (drafted, not yet pushed)
- Cycle check (16:14–16:16 SGT): /wynwood-grand-ec-mop-privatisation/, /buyer-guides/ and /wynwood-grand-ec-application-process/ are still “URL is unknown to Google”. Homepage is still Submitted and indexed; last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT. URL sitemap lastSubmitted 15:57:43 SGT and image sitemap lastSubmitted 15:30:56 SGT, both still pending, 0 errors, 0 warnings.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query or by page. Site-wide total (no country filter) returned 0 clicks and 0 impressions. Too early to tell on rankings; finalized data also lags 2–3 days.
- SERP spot check (Google, gl=sg, hl=en, pws=0, 16:16 SGT): the site is not in the first-page organic results for “wynwood grand nearby schools” or “wynwood grand mop”. Competitors occupy the schools results (for example wynwoodgrand-ec.com, hdbec.sg, wynwoodgrandlaunch.com). A third query, “wynwood grand primary school 1km”, did not return a usable project-focused first page in this check.
- Chosen action (different from batch 10’s MOP page and schema): a new page at /wynwood-grand-ec-nearby-schools/. Official MOE Primary 1 rules for the 1km and 1–2km home-school distance bands are explained from MOE’s distance and home-address pages (updated 11 September and 30 September 2026, checked 5 December 2026). The page does not assign official 1km or 1–2km bands to Wynwood Grand, because MOE measures HSD from the building outline of the unit address, and unit addresses have not been published. Instead it lists the four primary schools labelled on HDB’s official location plan for the Woodlands Drive 17 land parcel (Innova, Si Ling, Woodgrove and Woodlands Ring Primary), notes that Innova Primary’s official address is 80 Woodlands Drive 17, and lists all 12 government primary schools in MOE’s Woodlands planning-area directory (retrieved from data.gov.sg on 5 December 2026), each linked to its MOE SchoolFinder profile. Readers are pointed to OneMap School Query for official HSD checks. No kilometre figures and no ERA distances on this page. FAQPage plus WebPage, BreadcrumbList, the guide Organization and the project ApartmentComplex. No Person/author schema and no social links.
- Wired into sitemap.xml (now 14 URLs), the /buyer-guides/ hub, the homepage buyer-guides list, English and Chinese related-lists, and a “Read more” link from the location page’s schools section. Footer disclaimer and CDL developer line match the rest of the site. WhatsApp number remains +65 8952 7700. Homepage title unchanged.
- Status: drafted ✔ / deployed ✔ (origin f854fe7, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.


## 2026-12-05 (Sat) 16:21 SGT — SEO batch 11 deployed and verified live
- Origin main is f854fe7, committed 16:20:37 SGT. GitHub Pages last-modified on all 14 pages and sitemap.xml: 16:20:59 SGT.
- Live curl (16:21 SGT): all 14 pages and sitemap.xml return 200. Live homepage and /wynwood-grand-ec-nearby-schools/ HTML match the local batch 11 files. Homepage title unchanged.
  - The new nearby-schools page is live, with MOE’s 1km and 1–2km Primary 1 rules, the four primary schools labelled on HDB’s location plan, the official 12-school Woodlands directory, a statement that no official 1km or 1–2km bands are assigned, the disclaimer, the CDL developer line, sticky enquiry bar and WhatsApp links.
  - The location page includes a “Read more” link to the schools page. The /buyer-guides/ hub also links to it.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 14 pages.
  - After masking github.io host URLs: the live HTML of the 14 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml lists 14 URLs, including /wynwood-grand-ec-nearby-schools/.
- IndexNow ping at 16:21 SGT (key file 200; all 14 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 16:21:17 SGT (API lastSubmitted 2026-12-05T08:21:17.323Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url /wynwood-grand-ec-nearby-schools/ at 16:21 SGT: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=0OhNVRrLhAVDRGjsbVLjKg
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the new page is unknown to Google; expected).

## 2026-12-05 (Sat) ~16:50 SGT — SEO batch 12 (drafted, not yet pushed)
- Cycle check (16:46–16:47 SGT): /wynwood-grand-ec-nearby-schools/, /wynwood-grand-ec-mop-privatisation/, /buyer-guides/ and /wynwood-grand-ec-application-process/ are still “URL is unknown to Google”. The ~16:19 SGT Request indexing of the earlier unknown pages has not yet shown a crawl or a coverage change; too early to tell. The schools page only went live at 16:20:59 SGT, so it was almost certainly not in that request set. Homepage is still Submitted and indexed; last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT (before the 14:47 SGT debrand and later batches). Rechecked and still indexed: /ec-payment-schemes-deferred-vs-normal/ last crawl 14:27:16 SGT, /wynwood-grand-faq/ last crawl 14:31:39 SGT, /cdl-executive-condominium-track-record/ last crawl 14:32:09 SGT (all before the debrand). Sitemap lastSubmitted 16:21:17 SGT, still pending, 0 errors, 0 warnings.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query. Site-wide total returned 0 clicks and 0 impressions. Too early to tell on rankings; finalized data also lags 2–3 days.
- Long-tail SERP spot check (Google, gl=sg, hl=en, pws=0, 16:47 SGT): this host is not in the first-page organic results for “wynwood grand mrt”, “wynwood grand woodlands south” or “wynwood grand nearby schools”.
- New /wynwood-grand-ec-mrt-transport/ guide: Woodlands South MRT (TE3) on the Thomson–East Coast Line, station exits, first and last trains, the one-stop TEL link to Woodlands interchange and the Integrated Transport Hub, the RTS Link to Johor Bahru, and the North–South Corridor. Facts are from LTA and HDB pages only, each with a URL and date (LTA TE3 station page, checked 5 December 2026; LTA TEL factsheet, 11 January 2020; LTA TEL project page for the 31 January 2020 Stage 1 opening; HDB Woodlands Drive 17 location plan and 26 August 2025 tender result; LTA ITH release, 17 May 2021; LTA bus-connectivity release, 20 September 2026; LTA RTS factsheet, 2 December 2026; LTA and Malaysia Ministry of Transport RTS timeline, 2 October 2026; LTA North–South Corridor timeline, 17 September 2026). No invented walking times or kilometre figures from the site to the station. FAQPage plus WebPage, BreadcrumbList, the guide Organization and the project ApartmentComplex. No Person/author schema and no social links.
- Wired into sitemap.xml (now 15 URLs), the /buyer-guides/ hub, the homepage buyer-guides list, English and Chinese related-lists, and a “Read more” link from the location page’s MRT section. Footer disclaimer and CDL developer line match the rest of the site. WhatsApp number remains +65 8952 7700. Homepage title unchanged.
- Status: drafted ✔ / deployed ✔ (origin d43a6ec, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.

## 2026-12-05 (Sat) 16:53 SGT — SEO batch 12 deployed and verified live
- Origin main is d43a6ec, committed 16:52:14 SGT. GitHub Pages last-modified on all 15 pages and sitemap.xml: 16:52:31 SGT.
- Live curl (16:52 SGT): all 15 pages and sitemap.xml return 200. Live homepage and /wynwood-grand-ec-mrt-transport/ HTML match the local batch 12 files. Homepage title unchanged.
  - The new MRT and transport page is live, with official LTA and HDB facts on Woodlands South (TE3), station exits, first and last trains, the Woodlands interchange and Integrated Transport Hub, the RTS Link and the North–South Corridor, a statement that no official walking time is given, the disclaimer, the CDL developer line, sticky enquiry bar and WhatsApp links.
  - The location page includes a “Read more” link to the transport page. The /buyer-guides/ hub also links to it.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 15 pages.
  - After masking github.io host URLs: the live HTML of the 15 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml lists 15 URLs, including /wynwood-grand-ec-mrt-transport/.
- IndexNow ping at 16:53 SGT (key file 200; all 15 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 16:53:00 SGT (API lastSubmitted 2026-12-05T08:53:00.682Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url /wynwood-grand-ec-mrt-transport/ at 16:53 SGT: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=MQ9ytWBfLYxWc-tKtIpVbQ
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the new page is unknown to Google; expected).

## 2026-12-05 (Sat) ~17:25 SGT — SEO batch 13 (drafted, not yet pushed)
- Cycle check (17:21 SGT): /wynwood-grand-ec-mrt-transport/, /wynwood-grand-ec-nearby-schools/, /wynwood-grand-ec-mop-privatisation/, /buyer-guides/ and /wynwood-grand-ec-application-process/ are still “URL is unknown to Google”. No new crawl or coverage change since the 16:53 SGT live checks. Homepage is still Submitted and indexed; last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT (before the 14:47 SGT debrand and later batches).
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query. Site-wide total returned 0 clicks and 0 impressions. Too early to tell on rankings; finalized data also lags 2–3 days.
- SERP spot check (Google, gl=sg, hl=en, pws=0, 17:22 SGT): the first-page organic check could not be completed this cycle because Google served a traffic-block / CAPTCHA interstitial. That is not a ranking result.
- New /ec-vs-private-condo-hdb-bto/ guide: compares official HDB and IRAS rules for a new Executive Condominium, a private condominium and an HDB BTO flat (eligibility, income ceilings, grants, MOP, resale and ABSD). Facts are from HDB and IRAS pages only, each with a URL and date, including HDB’s 22 August 2026 income-ceiling release (S$16,000 remains the ceiling for Wynwood Grand because the Woodlands Drive 17 tender was awarded on 26 August 2025), the CPF Housing Grant for an EC of up to S$30,000, the Enhanced CPF Housing Grant of up to S$120,000 for HDB flats, 5-year vs 10-year MOP rules, and IRAS ABSD rates from 27 April 2023 plus the remission for HDB flats and new EC units. No invented asking prices or BTO prices. FAQPage plus WebPage, BreadcrumbList, the guide Organization and the project ApartmentComplex. No Person/author schema and no social links.
- Wired into sitemap.xml (now 16 URLs), the /buyer-guides/ hub, the homepage buyer-guides list, English and Chinese related-lists, and a “Read more” link from the eligibility page. Footer disclaimer and CDL developer line match the rest of the site. WhatsApp number remains +65 8952 7700. Homepage title unchanged.
- Status: drafted ✔ / deployed ✔ (origin d213e94, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl.

## 2026-12-05 (Sat) 17:28 SGT — SEO batch 13 deployed and verified live
- Origin main is d213e94, committed 17:27:07 SGT. GitHub Pages last-modified on all 16 pages and sitemap.xml: 17:27:30 SGT.
- Live curl (17:27 SGT): all 16 pages and sitemap.xml return 200. Live homepage and /ec-vs-private-condo-hdb-bto/ HTML match the local batch 13 files. Homepage title unchanged.
  - The new comparison page is live, with official HDB and IRAS rules on eligibility, income ceilings, grants, MOP, resale and ABSD, a statement that it does not invent asking prices, the disclaimer, the CDL developer line, sticky enquiry bar and WhatsApp links.
  - The eligibility page includes a “Read more” link to the comparison page. The /buyer-guides/ hub also links to it.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 16 pages.
  - After masking github.io host URLs: the live HTML of the 16 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml lists 16 URLs, including /ec-vs-private-condo-hdb-bto/.
- IndexNow ping at 17:28 SGT (key file 200; all 16 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 17:28:13 SGT (API lastSubmitted 2026-12-05T09:28:13.457Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url /ec-vs-private-condo-hdb-bto/ at 17:28 SGT: URL is unknown to Google. Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=tsmQP9w3bd2R8xbnNiM4IQ
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the new page is unknown to Google; expected).

## 2026-12-05 (Sat) ~17:52 SGT — SEO cycle (off-site link pack; no site batch)
- Cycle check (17:52 SGT): /ec-vs-private-condo-hdb-bto/, /wynwood-grand-ec-mrt-transport/, /wynwood-grand-ec-nearby-schools/, /wynwood-grand-ec-mop-privatisation/, /buyer-guides/ and /wynwood-grand-ec-application-process/ are still “URL is unknown to Google”. No new crawl or coverage change.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): no rows for Singapore (country sgp) by query. Site-wide total returned 0 clicks and 0 impressions. Too early to tell on rankings; finalized data also lags 2–3 days.
- SERP retry (Google, gl=sg, hl=en, pws=0, 17:52 SGT, query “Wynwood Grand EC”): Google served a traffic-block / CAPTCHA interstitial. Not a ranking result; no further queries were run this cycle.
- Action this cycle (not a new page, and no on-site title or meta rewrite): a ready-to-use off-site link pack for profile and forum posts, saved locally at /workspace/wynwood-seo/offsite-link-pack-2026-12-05.md (not added to the public site). It uses only facts already cited on the guide, keeps the GitHub Pages site free of agent name, CEA number, ERA branding and social links, and flags PropertyGuru’s agent-profile website-link policy. Title and meta changes were not made because there are still no Search Console impressions to aim at, and the live SERP check could not be completed.
- No cloud_prompt_batch14.txt and no site files changed, except this changelog entry (local until a later batch includes it). WhatsApp number remains +65 8952 7700. Homepage title unchanged.
- Status: drafted ✔ / deployed — (no site push this cycle) / verified live — / confirmed indexed —

## 2026-12-05 (Sat) ~18:22 SGT — SEO batch 14 (drafted, not yet pushed)
- Cycle check (18:19 SGT): /wynwood-grand-ec-mop-privatisation/ is now Submitted and indexed. Last crawl 2026-12-05T10:08:32Z = 18:08:32 SGT (after the ~18:05 SGT Request indexing). Canonicals match. Breadcrumbs rich results PASS. Still unknown: /ec-vs-private-condo-hdb-bto/, /wynwood-grand-ec-mrt-transport/, /wynwood-grand-ec-nearby-schools/, /buyer-guides/ and /wynwood-grand-ec-application-process/. No live Google results check this cycle (the previous CAPTCHA was at 17:52 SGT, less than an hour earlier).
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): Singapore (country sgp) site-wide total is 0 clicks and 1 impression, average position 2. By page (no country filter): the homepage had 1 impression at position 2, /prices-floor-plans/ 1 impression at position 3, and /showflat-launch-dates/ 1 impression at position 9. No query rows were returned, so the search term is not known. The dated breakdown shows that impression on 2026-12-04; Google marks 4 December as firstIncompleteDate, so the figure may still change.
- Audit of the listed on-page gaps: BreadcrumbList is already present on all 15 guide pages (only the homepage lacks it; the newly indexed MOP page already passes Breadcrumbs). Homepage and Chinese hreflang en-SG / zh-Hans-SG / x-default pairs are already correct. The homepage already links every guide with descriptive anchor text (the hub is linked after the list). Sitemap lastmod dates are already 2026-12-05. A visible “Updated 5 December 2026” line is already on every English guide; it is missing only on the homepage and the Chinese page. There is no llms.txt.
- Action this cycle (not a new page): align FAQPage schema with the visible FAQ text. The homepage and /wynwood-grand-faq/ already matched. Schema answers (and one question title) were updated to match the visible Common questions on /ec-vs-private-condo-hdb-bto/, /wynwood-grand-ec-nearby-schools/, /wynwood-grand-ec-mop-privatisation/ and /wynwood-grand-ec-mrt-transport/. A visible Common questions section was added on /ec-payment-schemes-deferred-vs-normal/ and /cdl-executive-condominium-track-record/, using the existing schema wording already supported by those pages’ sources, so the FAQ is no longer schema-only. /wynwood-grand-ec-application-process/ already matched its visible Short answers. No new facts.
- Status: drafted ✔ / deployed ✔ (origin 870bb58, see next entry) / verified live ✔ (see next entry) / confirmed indexed —

## 2026-12-05 (Sat) 18:25 SGT — SEO batch 14 deployed and verified live
- Origin main is 870bb58, committed 18:24:13 SGT. GitHub Pages last-modified on the checked pages and sitemap.xml: 18:24:32 SGT.
- Live curl (18:24 SGT): the homepage, the six changed guides and sitemap.xml all return 200. Live HTML matches the local batch 14 files. Homepage title unchanged.
  - FAQPage JSON-LD parses on the homepage and on all six changed guides. Schema questions and answers match the visible FAQ text (homepage 5; comparison 4; schools 4; MOP 5; transport 4; payment 4; CDL 3).
  - A visible Common questions section is live on /ec-payment-schemes-deferred-vs-normal/ (4 questions) and /cdl-executive-condominium-track-record/ (3 questions).
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on the homepage and the six changed guides.
  - After masking github.io host URLs: the live HTML of those pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml still lists 16 URLs.
- IndexNow ping at 18:25 SGT (key file 200; all 16 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 18:24:59 SGT (API lastSubmitted 2026-12-05T10:24:59.586Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — (FAQ updates await recrawl; the MOP page was already indexed as of 18:08 SGT).

## 2026-12-05 (Sat) ~18:55 SGT — SEO batch 15 (drafted, not yet pushed)
- Cycle check (18:51–18:52 SGT): /ec-vs-private-condo-hdb-bto/, /wynwood-grand-ec-mrt-transport/, /wynwood-grand-ec-nearby-schools/, /buyer-guides/ and /wynwood-grand-ec-application-process/ are still “URL is unknown to Google”. The MOP page was already Submitted and indexed at the previous check (last crawl 18:08:32 SGT). Homepage and the other previously indexed guides were not re-inspected this cycle.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): Singapore (country sgp) site-wide total is 0 clicks and 1 impression, average position 2 (page 1). Singapore by query and Singapore by page returned no rows. Unfiltered by page: homepage 1 impression at position 2 (page 1), /prices-floor-plans/ 1 impression at position 3 (page 1), /showflat-launch-dates/ 1 impression at position 9 (page 1). Unfiltered by query returned no rows, so the search term is not known. These GSC positions are not attached to the four head terms below.
- Live Google Singapore check: reused the 18:27 SGT / 6:27pm SGT browser check (5 pages, about 50 results per query, no CAPTCHA). This host was not in the first 50 results (pages 1–5) for “Wynwood Grand EC”, “Wynwood Grand”, “Wynwood Grand EC price” or “Wynwood Grand showflat”. This cycle did not rerun a live Google results check.
- SERP-gap research for the head term “Wynwood Grand EC” is saved at /workspace/wynwood-seo/serp_gap_batch15.md. Typical ranking pages use an exact-match H1 or title, a project fact table, a dated updates section, a site plan, unit mix and amenities. Several of those figures (14 blocks of 8 storeys, tenure start 24 November 2025, vacant possession 28 February 2032, walking times, amenities) were not found on CDL, HDB, URA or LTA pages checked this cycle, so they are not added.
- Action this cycle: strengthen the homepage and the Chinese page for the head term. The homepage H1 now reads “Wynwood Grand EC” (the existing typography is kept, with “EC” as a small gold line under “Grand”). A visible “Updated 5 December 2026” byline, official rows (site area 25,207.2 sq m, maximum GFA 42,853 sq m, height 61 m SHD, tender price S$360,899,000, CDL estimated completion 2030, HDB 60-month completion period, Woodlands South TE3 without a walking time, CDL Q1 2027 launch target) and a dated “Latest official updates” list were added, each cited to a CDL, HDB, URA or LTA URL and date. A BreadcrumbList and dateModified were added to the homepage JSON-LD. The Chinese page gains a matching official fact table and sources. Homepage &lt;title&gt; is unchanged. Existing home-size and reported-date rows stay labelled as such. No prices, block counts, amenities or walking times were invented. WhatsApp remains +65 8952 7700. Sticky enquiry bar, footer disclaimer and CDL developer line unchanged.
- Status: drafted ✔ / deployed ✔ (origin 3659f1a, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl

## 2026-12-05 (Sat) 18:59 SGT — SEO batch 15 deployed and verified live
- Origin main is 3659f1a, committed 18:58:33 SGT. GitHub Pages last-modified on all 16 pages, sitemap.xml and style.css: 18:58:53 SGT.
- Live curl (18:59 SGT): all 16 pages and sitemap.xml return 200. Live homepage and /zh-wynwood-grand-ec/ HTML match the local batch 15 files. Homepage title unchanged.
  - Homepage H1 is “Wynwood Grand EC”. The official fact table and “Latest official updates” list are live (site area 25,207.2 sq m, maximum GFA 42,853 sq m, height 61 m SHD, tender price S$360,899,000, CDL estimated completion 2030, HDB 60-month completion period, Woodlands South TE3 without a walking time, CDL Q1 2027 launch target). A visible “Updated 5 December 2026” byline is present.
  - Homepage JSON-LD parses: WebSite, Organization, ApartmentComplex, WebPage (dateModified 2026-12-05), BreadcrumbList, FAQPage (5 questions).
  - The Chinese page is live with the official fact table (25,207.2 sq m, 42,853 sq m, S$360,899,000 and the other official rows). JSON-LD parses, with dateModified 2026-12-05.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 16 pages. Footer disclaimer and CDL developer line are intact on the homepage.
  - After masking github.io host URLs: the live HTML of the 16 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml still lists 16 URLs.
- IndexNow ping at 18:59 SGT (key file 200; all 16 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 18:59:23 SGT (API lastSubmitted 2026-12-05T10:59:23.334Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url homepage at 18:59 SGT: still Submitted and indexed. Canonicals match. Last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT (before the 14:47 SGT debrand and this batch). Inspection: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=w4ZWyUyAR2k2_BU3hSEXKg
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the homepage is indexed, but the last crawl is still 03:01 SGT, so this batch is not in the crawled copy yet).

## 2026-12-05 (Sat) ~19:22 SGT — SEO batch 16 (drafted, not yet pushed)
- Cycle check (19:19 SGT): the homepage is still Submitted and indexed. Last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT, so it has not been recrawled since then (the 14:47 SGT debrand and batches 12–15 are not in the crawled copy yet). Still unknown: /ec-vs-private-condo-hdb-bto/, /wynwood-grand-ec-mrt-transport/, /wynwood-grand-ec-nearby-schools/, /buyer-guides/ and /wynwood-grand-ec-application-process/. No live Google results check this cycle (a separate browser check was already running).
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): Singapore (country sgp) site-wide total is 0 clicks and 1 impression, average position 2 (page 1). Singapore by query and Singapore by page returned no rows. Unfiltered by page: homepage 1 impression at position 2 (page 1), /prices-floor-plans/ 1 impression at position 3 (page 1), /showflat-launch-dates/ 1 impression at position 9 (page 1). Unfiltered by query returned no rows, so the search term is not known. These GSC positions are not attached to the long-tail queries below.
- Action this cycle (not a new page, and different from batch 15): retitle the 14 English guide pages for long-tail buyer queries. Each &lt;title&gt; now leads with “Wynwood Grand EC” plus the query intent, is unique, and is within about 60 characters (37–58). Meta descriptions were tightened to around 150 characters (144–183) and kept in sync with og:title, og:description and the WebPage JSON-LD name/description. H1s were aligned where they did not already match the intent (income ceiling, nearest MRT, location, comparison, developer, FAQ, launch dates, vs Solano Grand). Visible body facts were not changed. Homepage title, meta and H1 were left unchanged (already set for the head term in batch 15). The Chinese page title and H1 were left unchanged. WebSearch for “Wynwood Grand EC income ceiling”, “MOP”, “launch date”, “payment scheme”, “nearest MRT” and “schools” shows competitor and official HDB pages occupying those queries; our previous titles often omitted “EC”, ran long, or led with a generic phrase instead of the query.
- Every English guide and the Chinese page already linked back to the homepage with the exact anchor text “Wynwood Grand EC” (breadcrumb). Those links were kept.
- WhatsApp remains +65 8952 7700. Sticky enquiry bar, footer disclaimer and CDL developer line unchanged. No Person/author schema or social links.
- Status: drafted ✔ / deployed ✔ (origin 5bd0845, see next entry) / verified live ✔ (see next entry) / confirmed indexed — pending recrawl

## 2026-12-05 (Sat) 19:25 SGT — SEO batch 16 deployed and verified live
- Origin main is 5bd0845, committed 19:24:21 SGT. GitHub Pages last-modified on all 16 pages and sitemap.xml: 19:24:45 SGT.
- Live curl (19:25 SGT): all 16 pages and sitemap.xml return 200. Live HTML matches the local batch 16 files. Homepage title, meta and H1 are unchanged.
  - The 14 English guides have the new unique titles and H1s live (each title starts with “Wynwood Grand EC”, 37–58 characters). Meta descriptions, og:title, og:description and WebPage JSON-LD name/description match. JSON-LD parses on all 16 pages. The Chinese page title and H1 are unchanged.
  - All 16 titles and all 16 H1s are unique.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 16 pages.
  - Every guide still links back to the homepage with the exact anchor text “Wynwood Grand EC”.
  - After masking github.io host URLs: the live HTML of the 16 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml still lists 16 URLs.
- IndexNow ping at 19:25 SGT (key file 200; all 16 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 19:25:10 SGT (API lastSubmitted 2026-12-05T11:25:10.001Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the new titles await a Google recrawl; the homepage last crawl was still 03:01 SGT at the previous inspection).

## 2026-12-05 (Sat) ~19:50 SGT — SEO cycle (competitor link and citation research; no site batch)
- Cycle check (19:44–19:46 SGT): the homepage is still Submitted and indexed. Last crawl is still 2026-12-04T19:01:14Z = 5 Dec 03:01 SGT, so it has not been recrawled since then. Two batch 16 guides were also inspected: /ec-eligibility-hdb-upgraders/ and /showflat-launch-dates/ are both Submitted and indexed, with last crawl 2026-12-05T03:46:25Z = 11:46:25 SGT. That crawl is after the morning batches but before the 14:47 SGT debrand and before the 19:24 SGT title changes, so the new long-tail titles are not in the crawled copies yet. Breadcrumbs rich results PASS on both guides. No live Google results check this cycle; the 19:20 SGT / 7:20pm SGT browser check (site not on pages 1–5 for 8 queries; top 3 for “Wynwood Grand EC” were wynwoodgrands.com.sg, thewynwoodgrand.sg and propertyguru.com.sg) was reused.
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): Singapore (country sgp) site-wide total is 0 clicks and 1 impression, average position 2 (page 1). Singapore by query and Singapore by page returned no rows. Unfiltered by page: homepage 1 impression at position 2 (page 1), /prices-floor-plans/ 1 impression at position 3 (page 1), /showflat-launch-dates/ 1 impression at position 9 (page 1). Unfiltered by query returned no rows, so the search term is not known.
- Action this cycle (not a new page, and not a title or homepage rewrite): competitor link and citation research, saved at /workspace/wynwood-seo/link_targets_2026-12-05.md (not added to the public site). It lists 8 legitimate places for the site owner to post a helpful link, including three ready-to-post forum or Reddit replies that correct the two Woodlands Drive 17 EC sites and the earlier MOP / income-ceiling rules, plus profile bio fields. White-hat only: no spam, no fake reviews, no paid links; HardwareZone advertising rules and CEA identification (name, registration number, agency) are flagged. No official Wynwood Grand-titled HardwareZone or Reddit thread was found. No cloud_prompt_batch17.txt and no site files changed, except this changelog entry (local until a later batch includes it). WhatsApp number remains +65 8952 7700. Homepage title unchanged.
- Status: drafted ✔ / deployed — (no site push this cycle) / verified live — / confirmed indexed —

## 2026-12-05 (Sat) ~20:18 SGT — SEO batch 17 (drafted, not yet pushed)
- Cycle check (20:13–20:16 SGT): inspect_url on the homepage, /ec-eligibility-hdb-upgraders/ and /wynwood-grand-ec-mop-privatisation/ (the two retitled guides). All three remain Submitted and indexed. Last crawls are unchanged from earlier today: homepage 2026-12-04T19:01:14Z = 5 December 03:01:14 SGT; eligibility 2026-12-05T03:46:25Z = 11:46:25 SGT; MOP 2026-12-05T10:08:32Z = 18:08:32 SGT. None have been recrawled since batch 16 went live at 19:24 SGT, so Google has not yet picked up those new titles. Canonicals still match. Breadcrumbs rich results PASS (eligibility’s API still shows “Unnamed item”; the MOP breadcrumb label is “Wynwood Grand EC MOP and privatisation”).
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): Singapore (country sgp) site-wide total is 0 clicks and 1 impression, average position 2 (page 1). Singapore by query and Singapore by page returned no rows. Unfiltered by page: homepage 1 impression at position 2 (page 1), /prices-floor-plans/ 1 impression at position 3 (page 1), /showflat-launch-dates/ 1 impression at position 9 (page 1). Unfiltered by query returned no rows, so the search term is not known. A separate live Google check of the four main queries is running outside this cycle and is not recorded here.
- Technical check of all 16 existing local pages: every canonical matches the page’s own URL; hreflang en-SG / zh-Hans-SG / x-default appears only on the homepage and the Chinese page, correctly paired; no broken internal links. No on-site canonical, hreflang or link fixes were required. The new page has a self-canonical, no hreflang pair (there is no Chinese counterpart), and BreadcrumbList items use URL strings.
- Action this cycle: a new guide at /woodlands-drive-17-ec-sites-compared/ that separates the two official Woodlands Drive 17 Executive Condominium sites. Search results and forum posts mix them up, including on price. Official figures only, each with URL and date: HDB awarded the earlier site to CDL Divine Pte. Ltd. on 26 August 2025 (published 25 August 2025) for S$360,899,000 (site area 25,207.2 sq m, max GFA 42,853 sq m, height 61 m SHD, HDB estimate 420 units, which may vary; CDL lists an estimated 430); HDB awarded the later site to Sim Lian Land Pte Ltd and Sim Lian Development Pte Ltd on 20 January 2026 for S$484,000,000 (site area 26,979.9 sq m, max GFA 56,658 sq m, height 61 m SHD, HDB estimate 560 units, which may vary; provisional rate S$8,542.48 psm/GFA). Both keep the S$16,000 income ceiling and a five-year MOP from TOP, because both awards were before 24 August 2026 and both tenders closed before 8 May 2026. The page states plainly that official asking prices and a launch date for the later site have not been published on the cited HDB, URA or CDL pages, as of 5 December 2026. It does not use an unofficial marketing name for the later site, and it does not invent prices, walking times or a calendar closing date for the earlier tender beyond the 26 August 2025 award. Sources include the two HDB Pulse award pages, the 13 January 2026 provisional result, URA 17 October 2024, CDL upcoming launches, the June 2026 residential portfolio (content as at 19 June 2026) and CDL’s 13 August 2026 1H results (Wynwood Grand, Q1 2027 launch target).
- The new page is linked from the homepage buyer-guides list, the /buyer-guides/ hub (visible list and ItemList), /wynwood-grand-ec-mop-privatisation/, /ec-eligibility-hdb-upgraders/ and /woodlands-drive-17-location/ (plus related-guide lists on the other English guides and the Chinese page). sitemap.xml now lists 17 URLs. Title: “Wynwood Grand EC and the Later Woodlands Drive 17 Site”. Look, sticky WhatsApp enquiry bar, footer disclaimer and CDL developer line are unchanged. WhatsApp number remains +65 8952 7700. Homepage title unchanged.
- Status: drafted ✔ / deployed — / verified live — / confirmed indexed —

## 2026-12-05 (Sat) 20:23 SGT — SEO batch 17 deployed and verified live
- Origin main is eacfa23, committed 20:21:07 SGT. GitHub Pages last-modified on all 17 pages and sitemap.xml: 20:21:37 SGT.
- Live curl (20:22 SGT): all 17 pages and sitemap.xml return 200. Live HTML matches the local batch 17 files. Homepage title unchanged.
  - The new comparison page /woodlands-drive-17-ec-sites-compared/ is live, with official HDB tender figures for the CDL Wynwood Grand site and the later Sim Lian site, a clear statement of what has not been published, the disclaimer, the CDL developer line, sticky enquiry bar and WhatsApp links.
  - Internal links to the new page are live on the homepage, /buyer-guides/, /wynwood-grand-ec-mop-privatisation/, /ec-eligibility-hdb-upgraders/, /woodlands-drive-17-location/, the other English related-guide lists and the Chinese page.
  - JSON-LD parses on all 17 pages. All 17 titles and all 17 H1s are unique.
  - Visible WhatsApp links still use +65 8952 7700; sticky enquiry bar present on all 17 pages.
  - After masking github.io host URLs: the live HTML of the 17 pages and sitemap.xml have no remaining name or registration-number hits.
  - sitemap.xml lists 17 URLs, including /woodlands-drive-17-ec-sites-compared/.
- IndexNow ping at 20:22:43 SGT (key file 200; all 17 sitemap URLs): api.indexnow.org 200, bing.com/indexnow 200, yandex.com/indexnow 200.
- submit_sitemap at 20:22:50 SGT (API lastSubmitted 2026-12-05T12:22:50.261Z): HTTP 204, 0 errors, 0 warnings, isPending true.
- inspect_url /woodlands-drive-17-ec-sites-compared/ at 20:22 SGT: URL is unknown to Google (expected for a new page). Saved for tomorrow’s indexing list: https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=yBunz9Tlly8Yoezgl_iPnw
- Nothing broken found in the live checks.
- Status: drafted ✔ / deployed ✔ / verified live ✔ / confirmed indexed — pending recrawl (the new page is unknown to Google; expected).

## 2026-12-05 (Sat) ~20:51 SGT — SEO batch 18 (drafted, not yet pushed)
- Cycle check (20:46–20:47 SGT): inspect_url on the homepage, /ec-vs-private-condo-hdb-bto/ and /woodlands-drive-17-ec-sites-compared/. The homepage is still Submitted and indexed; last crawl is still 2026-12-04T19:01:14Z = 5 December 03:01:14 SGT, so it has not been recrawled since the 14:47 SGT debrand or later batches. The EC-vs-private comparison page and the new Woodlands Drive 17 sites page are still “URL is unknown to Google” (expected). Inspection links: homepage https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=WnETYK244wyta7KgWccUyg ; comparison https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=-a8Y6rvIZsBdzRVE7Elg4A ; new sites page https://search.google.com/search-console/inspect?resource_id=https://garylimjunwei.github.io/wynwood-grand-ec/&id=Ltg41Sb047OtJDBRoaCpEQ
- Search Console analytics for 8 Nov–5 Dec 2026 (last 28 days, dataState all): Singapore (country sgp) site-wide total is 0 clicks and 1 impression, average position 2 (page 1). Singapore by query and Singapore by page returned no rows. Unfiltered by page: homepage 1 impression at position 2 (page 1), /prices-floor-plans/ 1 impression at position 3 (page 1), /showflat-launch-dates/ 1 impression at position 9 (page 1). Unfiltered by query returned no rows, so the search term is not known. Live Google check this cycle was skipped; the 20:14 SGT / 8:14pm SGT check is reused (this host was not on pages 1–5 for the four main queries “Wynwood Grand EC”, “Wynwood Grand”, “Wynwood Grand EC price” and “Wynwood Grand showflat”).
- PageSpeed Insights API: an unauthenticated call to pagespeedonline.googleapis.com at 20:47 SGT returned HTTP 429 (quota exceeded for the default public project). Scores below are from local Lighthouse 12.8.2 (Headless Chrome) on the live URLs, mobile and desktop, run 20:48–20:49 SGT. Lab reports TBT; INP is a field metric and was not available without the API. Pages tested: homepage, /ec-vs-private-condo-hdb-bto/, /wynwood-grand-faq/ and /woodlands-drive-17-ec-sites-compared/. SEO 100 and accessibility 100 on all eight runs. Performance: homepage mobile 93 (LCP 1.1 s, CLS 0, TBT 320 ms); homepage desktop 100 (LCP 0.4 s, CLS 0, TBT 0 ms); comparison mobile 100 (LCP 0.9 s, CLS 0, TBT 0 ms) and desktop 100 (LCP 0.3 s); FAQ mobile 98 (LCP 1.0 s, CLS 0, TBT 160 ms) and desktop 100 (LCP 0.3 s); new sites page mobile 99 (LCP 0.9 s, CLS 0, TBT 130 ms) and desktop 100 (LCP 0.3 s). No performance redesign was made.
- Technical audit of all 17 local pages: every <img> has alt text and width/height (content images are only on the homepage and the Chinese page). No indexable page has a robots noindex meta; 404.html already has noindex. robots.txt allows crawlers and lists both sitemaps. No orphans: every page has 15 or 16 inbound internal links. JSON-LD parses on all 17 pages. FAQPage questions and answers match the visible FAQ text on every page that has an FAQ (homepage uses <details>; the FAQ guide uses <h2>). ApartmentComplex has name, url and address. Required BreadcrumbList and Organization properties are present.
- Real issues fixed in this batch (look, sticky WhatsApp bar, footer disclaimer, CDL developer line and homepage title unchanged): (1) flatten BreadcrumbList item from a WebPage object to a URL string on the 15 pages that still used the object form, matching the homepage and the new sites page and addressing Search Console’s “Unnamed item” display on the eligibility breadcrumb; (2) add a publisher Organization.logo (the existing 180×180 apple-touch-icon.png, not a CDL logo) on all 17 pages; (3) change the homepage brand link aria-label from “Wynwood Grand home” to “WYNWOOD GRAND home” so the visible label is in the accessible name (WCAG 2.5.3; Lighthouse label-content-name-mismatch on the homepage only).
- Status: drafted ✔ / deployed — / verified live — / confirmed indexed —
