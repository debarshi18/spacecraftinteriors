# Service route manifest

This inventory covers the service content already present on `seo-restructuring` at `1a9c2cb`. The search intents below are editorial assignments based on the existing copy. Business-owner confirmation and live search data are pending.

| Service | Legacy URL | Dedicated canonical path | Primary intent in Kolkata | Indexability | Legacy treatment |
|---|---|---|---|---|---|
| Services overview | `/services/` | `/services/` | Compare commercial interior design services | Indexable | Keep the hub and all seven anchors |
| Office Interior Design | `/services/#office-interiors` | `/services/office-interiors/` | Plan or fit out an office with workstations, collaboration areas and support spaces | Indexable | Keep anchor and link to detail |
| Corporate Office Interiors | `/services/#corporate-office-interiors` | `/services/corporate-office-interiors/` | Design a large or client-facing corporate office with receptions, boardrooms or phased execution | Indexable | Keep anchor and link to detail |
| Retail Shop Interiors | `/services/#retail-shop-interiors` | `/services/retail-shop-interiors/` | Fit out a shop for browsing, display and checkout | Indexable | Keep anchor and link to detail |
| Showroom Interior Design | `/services/#showroom-interiors` | `/services/showroom-interiors/` | Plan product displays, demos and consultation areas for a showroom | Indexable | Keep anchor and link to detail |
| Café & Restaurant Interiors | `/services/#cafe-restaurant-interiors` | `/services/cafe-restaurant-interiors/` | Plan hospitality interiors, seating and kitchen or service flow | Indexable | Keep anchor and link to detail |
| Commercial Renovation | `/services/#commercial-renovation` | `/services/commercial-renovation/` | Upgrade an existing office, showroom or other commercial space, including occupied premises | Indexable | Keep anchor and link to detail |
| Turnkey Interior Execution | `/services/#turnkey-execution` | `/services/turnkey-execution/` | Hire one team for design, procurement, site execution and handover | Indexable | Keep anchor and link to detail |

Indexable means the branch renders a self-canonical page without a noindex directive and includes it in its sitemap. Actual indexing and live URL history remain unverified.

## URL and intent decisions

- Retain the existing branch slugs. The handbook's alternative names are proposals. There are no confirmed replaced full URLs in this inventory. A request for a legacy fragment reaches the server as `/services/`, so the hub keeps the matching ID and links through to the detail page. Verify live URLs and backlinks before specifying any permanent redirects.
- Give the homepage the brand and commercial design introduction, the Services hub the service comparison role, and the office route the workspace planning intent. The current homepage title overlaps with the office route. The corporate office page has a narrower proposed focus on larger, client-facing workplaces. Check owner evidence and search queries before deciding whether that scope warrants a separate page long term.
- Keep commercial interior design as an umbrella topic on the homepage and hub. A separate page needs a verified scope distinct from offices, retail, hospitality, renovation and turnkey execution.
- Keep commercial renovation broad because the existing offering includes offices, shops and commercial floors. Treat office renovation as a subtopic until evidence supports a separate offering. Residential interiors need business-owner confirmation before creating a route.

The service records in `data/services.ts` drive the hub, detail routes and sitemap. Keep this manifest in sync when an offering or URL changes.

## Step 5 migration verification

Compared the route tree and service IDs against `main` at `8c8ec16`. The seven service detail routes are additions. The existing Services hub remains at `/services/`. No tracked full page URL was replaced, so this migration adds no redirect rules.

In local Chromium with JavaScript disabled, each of the seven legacy URLs targeted its original section. Each section linked to its dedicated page, which returned HTTP 200 with a matching self-canonical URL. The crawl found no broken root-relative HTML links across the 20 content routes. Unknown service and project paths returned 404. The header, footer, homepage cards and Workspace Builder use dedicated paths. The hub's section shortcuts still use local anchors.

Live URL history, backlinks, search indexing and Hostinger redirect behavior need production evidence. If a retired full URL is confirmed, document its equivalent destination and verify a single 301 hop on the host.
