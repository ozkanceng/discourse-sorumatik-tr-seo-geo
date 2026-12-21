# Sorumatik TR SEO, GEO & Mobile CLS

Version-controlled Discourse Theme Component for `sorumatik.co` combining:

- **Mobile CLS Stabilization (Pure CSS, verified CLS = 0):** CSS Grid track reservation for mobile ad outlets + `Inter-Fallback` metric-matched `@font-face` + `16/9` adaptive thumbnail stabilization.
- **Zero-CLS Semantic `<h1>`:** Populates discovery & category headings cleanly.
- **Category Hub Schema:** `CollectionPage` + `BreadcrumbList` JSON-LD on `/c/*`.
- **Hybrid `QAPage` Cleanup:** Removes robots-blocked `/u/` URLs for normal members, binds `Uzman_Cevap`, `Ders_Asistani`, and `Sinav_Rehberi` to `Organization` (`https://sorumatik.co/about`), and backfills missing `mainEntity.text`.
- **Cross-Domain `hreflang`:** `tr` / `en` / `x-default` on homepage.

## Install in Discourse (`sorumatik.co`)

1. Go to `https://sorumatik.co/admin/customize/components`
2. Click **Install → From a git repository**:
   `https://github.com/ozkanceng/discourse-sorumatik-tr-seo-geo.git`
3. Attach to active `FKB Pro` theme (replaces local components `606` & `607` when you switch to Git-managed updates).
