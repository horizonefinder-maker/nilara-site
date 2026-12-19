# SEO / AEO / GEO audit — nilarahills.com — 19 Dec 2026

**Scope:** the live site (home page captured in a real browser, plus robots.txt, sitemap.xml and status checks on key URLs) and the source in GitHub `horizonefinder-maker/nilara-site` (commit ef870fb, then this change). Lanes: technical, on-page, structured data, images, sitemap, blog/content, local/entity, AI-search access.
**Not available:** Google Search Console, Bing Webmaster Tools, analytics and the Google Business Profile. So nothing here measures rankings, clicks or AI citations, and nothing is a site-wide guarantee.

## Summary

The site's SEO foundations are good: clean titles and descriptions, one H1 per page, canonicals, Resort + FAQ + breadcrumb structured data, descriptive WebP images with alt text, a fast response (135 ms to first byte, 0.6 s load in one browser sample) and an image sitemap.

Three things hold it back, in order:

1. **The live site is two months behind GitHub.** The live sitemap shows a 23 Oct 2026 build. The blog system added on 18 Nov was never deployed, `/blog/` returns 404, and the weekly publisher never ran: four posts due on 25 Nov, 2 Dec, 9 Dec and 16 Dec are still unpublished.
2. **Cloudflare's managed robots.txt blocks AI assistants from opening the site.** ChatGPT-User, Claude-User, Perplexity-User, Google-Agent, meta-externalfetcher and others are disallowed. When a traveller asks an assistant "where to stay in Mananthavady", it cannot fetch your pages live to check or quote them.
3. **There was no Blog in the navigation, and no content targets trip-planning searches yet.** This change fixes that (see the end).

## Findings

| # | Finding | Evidence | Severity | Owner | Fix |
|---|---|---|---|---|---|
| 1 | Live site not deployed since 23 Oct; `/blog/` 404 | sitemap `lastmod` 2026-10-23 on all 6 URLs; fetch of `/blog/` → 404; `src/published.json` empty | Critical | Ashwin | Run `npm run deploy` from the PC. Then check why the Windows task "Nilara Blog Publisher" did not run (Task Scheduler → History; `publish-log.md`) |
| 2 | Four scheduled posts overdue | `node scripts/blog.mjs status` shows Kuruva, Banasura, Thirunelli, Tholpetty as DUE | High | Ashwin | Once the task runs it publishes **one per week**, oldest first. Re-check each post's fees and dates first (list in `publish-schedule.md`) |
| 3 | User-triggered AI fetchers blocked | live robots.txt, "BEGIN Cloudflare Managed content": `Disallow: /` for ChatGPT-User, Claude-User, Perplexity-User, Google-Agent, GoogleOther, meta-externalfetcher, Amzn-User and more | High (AI visibility) | Ashwin (decision) | Cloudflare dashboard → AI Crawl Control / managed robots.txt: keep blocking **training** crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) if you want, but **allow the user-triggered agents** (ChatGPT-User, Claude-User, Perplexity-User, Google-Agent). Search indexers (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot) are already allowed |
| 4 | Two `User-agent: *` groups in robots.txt | Cloudflare's group plus the repo's group at the end | Low | Ashwin | Harmless today (both allow). Merge if you change the Cloudflare setting |
| 5 | No `sameAs` links (entity consistency) | `site.config.json` has empty `instagram` and `facebook` | Medium (local/GEO) | Ashwin | Fill in the Nilara Instagram/Facebook URLs and the Google Business Profile link if public; they then appear in the Resort data |
| 6 | Search Console / GBP not verifiable here | no access | Medium | Ashwin | Confirm the Domain property exists and the sitemap is submitted; resubmit after deploy so `/blog/` is found |
| 7 | `lastmod` is the build date on every page | sitemap | Low | Developer | Optional: use each page's real last-changed date so Google trusts `lastmod` |
| 8 | Valliyoorkavu distance differs | Places page says 3 km; Kerala Tourism says about 5 km | Low | Content | Align, or say "3–5 km" |
| 9 | No Markdown versions / `llms.txt` | `/llms.txt` → 404 | Optional | — | Not needed for Google. Worth adding only if you want a maintained guide for AI tools; low priority until #3 is fixed |

## What passed (home page, live)

- Title "Nilara Hills Resort, Mananthavady | Wayanad Stay with Pool" (58 chars); description 147 chars, says *boutique resort*.
- One H1; nine H2s; canonical `https://nilarahills.com/`; `index, follow, max-image-preview:large`.
- Structured data: WebSite, Resort (address, geo, check-in/out, amenities, offers), FAQPage.
- 13 images, all with alt text, width/height and WebP sizes; favicon and Apple touch icon present.
- 849 words of useful copy; WhatsApp and enquiry form as the call to action.
- Build checks (`npm test`) pass on all 8 pages after this change.

## Done in this change (pending deploy)

- **Blog page** at `/blog/`, now always built, with **Blog** in the main menu, footer and breadcrumbs, and `Blog` structured data listing the posts.
- **New post, live on deploy:** "Wayanad in Peak Season? Why Mananthavady Is the Better Base" — `/blog/mananthavady-wayanad-peak-season/`. Question headings, 13 dated sources, FAQ, links to /how-to-reach/, /places-near-mananthavady/ and /group-stays/. Sources in `research-notes/mananthavady-wayanad-peak-season.md`.

## Next steps

1. Deploy (`git pull`, then `npm run deploy`).
2. Decide on finding 3 (AI assistants) in Cloudflare.
3. Fix the weekly task so the overdue posts start going out.
4. In Search Console: resubmit the sitemap and request indexing for `/blog/` and the new post.

## Follow-up, 19 Dec 2026 (later the same day)

| # | Status |
|---|---|
| 1 | Fixed in code: deploys now run from GitHub Actions on every push. Goes live as soon as the `CLOUDFLARE_API_TOKEN` secret is added and the workflow is run. |
| 2 | Caught up: Kuruva, Banasura, Thirunelli and Tholpetty added to `src/published.json`; they go live with the next deploy. The weekly run on Wednesdays 13:45 IST publishes the rest (Edakkal next, 23 Dec). The Windows task had never run (no `publish-run.log` on the PC). |
| 3 | Partly: the site's own robots.txt now welcomes search engines and user-triggered AI agents and disallows only AI training crawlers. On 19 Dec the zone's managed robots.txt setting read as off, but Cloudflare's AI Crawl Control still lists user-triggered agents as "only on ad pages", and a live fetch by Claude was still refused by robots.txt. Changing that is Ashwin's call in the Cloudflare dashboard. |
| 4 | Will resolve once the Cloudflare managed block is off: only the site's own `User-agent: *` group remains. |
| 5 | Open: needs Nilara's Instagram / Facebook / Google Business Profile URLs. |
| 6 | Open: Ashwin to resubmit the sitemap in Search Console after the deploy. |
| 7 | Fixed: `lastmod` now uses each page's real date (post publish/fact-check date, newest post for /blog/, last commit for other pages). |
| 8 | Fixed: Valliyoorkavu shown as 3–5 km. |
| 9 | Not done (optional). |
