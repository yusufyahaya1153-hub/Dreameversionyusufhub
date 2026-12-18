# YUSUF83 Ads — Monetag-style Ad Network Rebuild

## Product direction
Rebuild YUSUF83 Ads as an advertising network with three distinct workspaces:
- **Advertisers:** create campaigns, submit creatives, choose approved targeting and budgets, fund campaigns, and view delivery/performance reports.
- **Publishers:** register websites/apps, verify ownership, request approval, create ad placements, integrate a publisher tag, and view impressions, clicks, estimated earnings, and payout status.
- **Managers / Admins:** review advertiser accounts and creatives, approve publisher properties and placements, manage inventory and policy, monitor delivery, payments, fraud signals, reports, and support.

The public website explains the network and routes each audience to the correct portal. This replaces the current classifieds-first experience; the existing repository and Supabase project are retained as the starting point.

## Core operating model
1. Advertiser creates a campaign and submits creative(s).
2. Manager reviews the advertiser, creative, destination URL, policy category, and campaign settings.
3. Advertiser funds the campaign through a server-verified payment flow (Paystack where enabled).
4. Publisher registers a property, verifies ownership, and gets manager approval.
5. Approved publisher creates placements and installs a site-specific ad tag.
6. The ad decision/serving service selects eligible, approved, funded campaigns for eligible placements.
7. Delivery events are recorded and validated; reports calculate advertiser spend and publisher earnings from the same auditable event ledger.
8. Manager reviews payout requests; payout status is updated only after a verified payment-provider or bank process.

## Required product areas
- Public marketing site: Home, How it works, For Advertisers, For Publishers, Pricing, Policies, Contact, sign in.
- Advertiser portal: overview, campaigns, create campaign, creatives, billing/funding, invoices/transactions, reports, account/settings.
- Publisher portal: overview, websites/apps, verification, ad units, integration instructions, performance, earnings, payout requests, account/settings.
- Manager portal: overview, advertiser review, campaign/creative moderation, publisher/property review, placements, delivery health, payment reconciliation, earnings/payout review, users, policy controls, audit log.
- Shared: secure authentication, role-based access control, responsive UI, notifications, consent/privacy controls, support, accessible forms.

## Technical and safety requirements
- Inspect and preserve existing Supabase schema, authentication, user records, and working integrations before changing them.
- Never expose Supabase service-role keys, Paystack secret keys, webhook secrets, or other private credentials in browser code or Git.
- Enforce permissions and critical transitions in database policies and trusted server/edge functions, not only in the UI.
- Payment success must be based on verified server-side provider confirmation/webhooks, never a browser redirect alone.
- Keep an immutable event/ledger trail for campaign charges, delivery events, publisher revenue, adjustments, and payouts.
- Add rate limits, bot/fraud checks, click/impression validation, destination checks, abuse reporting, and an auditable moderation process.
- Do not fabricate traffic, impressions, advertiser demand, publisher earnings, partnerships, or payment success.
- Use test/sandbox payment credentials until end-to-end checks pass; never commit real secrets.
- Make changes on this feature branch and use pull requests for review; do not overwrite the main branch directly.

## Delivery phases
1. **Discovery and safety baseline:** inspect repository, Supabase schema/RLS/functions, existing branches, and deployment configuration; document what is already working and what is missing.
2. **Product architecture and design system:** establish modern brand system, navigation, public landing pages, portal shells, reusable components, and mobile layouts.
3. **Identity and access:** advertiser/publisher registration, country-aware phone inputs, profiles, roles, sessions, and manager authorization.
4. **Advertiser workflow:** campaign creation, creative upload/review, budgets, billing and verified funding.
5. **Publisher workflow:** property submission/verification, placements, ad-tag generation, and publisher dashboard.
6. **Ad delivery and measurement:** eligible campaign selection, safe ad rendering, event collection, reporting, and revenue ledger.
7. **Manager operations:** moderation queues, account/property approvals, payment reconciliation, payout controls, audit logs, and policy tools.
8. **Quality and launch readiness:** security review, tests, accessibility, performance, SEO, privacy/legal checks, sandbox payment tests, and deployment verification.

## First implementation checkpoint
Do not remove or migrate production data during the initial redesign. First inventory the existing code and Supabase schema, then propose any schema migration separately for review. The platform must not claim to be a full ad network until the campaign, publisher, delivery, measurement, billing, and payout paths have been implemented and tested end to end.
