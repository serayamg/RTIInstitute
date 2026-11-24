# SEO & Acquisition Release Gate
Target: https://rtiinstitute.id (Hostinger). Do not change DNS or database provider.
## Before promotion
- Run npm ci, npm run lint, npm run typecheck, npm test and npm run build using the project's supported Node version. Run npm run test:production only with the explicitly isolated local rti_verify database and its documented prerequisites.
- Confirm NEXT_PUBLIC_SITE_URL=https://rtiinstitute.id and RTI_PUBLIC_INDEXING=1 only on the approved public environment; leave staging indexing disabled. Never expose secret values or weaken CSP, consent, anti-abuse or authentication.
- Verify optional Search Console ownership token and analytics configuration in the deployment environment. Check consent opt-in and opt-out; no personal data in analytics. Confirm inquiry notifications and CRM routing in staging.
- Record existing deployment/commit for rollback. Promote only on successful build/tests and approved operational readiness. Never reseed or overwrite production data for SEO.
## After promotion
- Run node scripts/check-public-release.mjs against the real public domain; confirm homepage quick inquiry, canonical URLs, robots and sitemap. Confirm mobile/desktop visually and measure Core Web Vitals using PageSpeed Insights.
- Submit sitemap through verified Search Console and inspect indexing. Validate GA4 key events (contact submission, RFQ, TNA and catalog interactions) with consent. Do not use production forms for synthetic submissions.
- Confirm real client references, trainer CVs, work samples and case studies have documented approval before publication. Do not fabricate logos, results or testimonials.
- Record production deployment ID, Git SHA, health checks and any outstanding external-account actions; rollback to previous deployment on critical regression.
## Subsequent backlog
- Validate remaining catalog numbers across all content and downloadable documents against published database records. Keep CMS ordering configurable.
- Improve homepage navigation, verified portfolio, keyword-specific landing pages, regulatory finder, annual planner, CRM lead scoring and proposal workflow by reusing existing components. Confirm TrainLive integration and data separation before publishing availability.
- Measure organic impressions, clicks, qualified leads, first response time, proposal rate and win rate monthly. No guaranteed ranking or revenue.
