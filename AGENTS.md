## Project rules

- All colours, gradients, shadows and fonts are tokens in `src/styles.css` (ink / mint / ember / sand surfaces on top of the shadcn set); components never use raw colour utilities. Why: one place to restyle the brand.
- Page photos live in `src/assets/*.jpg` and are imported directly by components/routes. Why: keeps all visual assets local and bundled cleanly by Vite.
- Contact details live only in `src/lib/site.ts`. Why: header, footer and policy pages must never disagree.
- The audit form's fields and allowed options live in `src/lib/audit-schema.ts`, shared by the form and `submitAuditRequest`; the server function inserts with the admin client and the `audit_requests` table has no public policies. Why: visitors may submit but never read enquiries.
- Legal pages are data (`LegalBlock[]`) rendered by `src/components/legal-page.tsx`; copy is kept verbatim from the client's document. Why: legal text must not be paraphrased.
- Every "audit" button uses `AuditLink` (`/#audit`). Why: one destination for all lead CTAs.
- Large page titles use the fluid title utilities in `src/styles.css`; full header navigation starts at `xl`. Why: bold titles and navigation stay balanced in smaller windows.
