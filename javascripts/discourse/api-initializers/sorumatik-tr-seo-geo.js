import { apiInitializer } from "discourse/lib/api";

const SITE_URL = "https://sorumatik.co";
const ORG_ABOUT_URL = "https://sorumatik.co/about";
const EXPERT_AUTHORS = new Set([
  "uzman_cevap",
  "ders_asistani",
  "sinav_rehberi",
  "sorumatik",
  "sorumatik_ai",
  "yapayzeka",
]);

function upsertJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!data) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function ensureHomeHreflang(isHome) {
  if (!isHome) return;
  const pairs = [
    { lang: "tr", href: "https://sorumatik.co/" },
    { lang: "en", href: "https://en.sorumatik.co/" },
    { lang: "x-default", href: "https://en.sorumatik.co/" },
  ];
  pairs.forEach((p) => {
    if (!document.querySelector(`link[rel="alternate"][hreflang="${p.lang}"]`)) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = p.lang;
      link.href = p.href;
      document.head.appendChild(link);
    }
  });
}

function setSeoH1(text) {
  const h1 = document.querySelector("#main-outlet .list-controls .container > h1");
  if (!h1) return;
  const current = (h1.textContent || "").trim();
  const replaceable =
    !current || h1.classList.contains("sr-only") || h1.classList.contains("sorm-seo-h1");
  if (replaceable && current !== text) {
    h1.textContent = text;
  }
  h1.classList.add("sorm-seo-h1");
}

function enhanceDiscoveryH1AndCategorySchema() {
  const path = window.location.pathname || "/";
  const isHome =
    path === "/" || path === "/latest" || path === "/top" || path === "/categories";
  const isCategory = path.startsWith("/c/");

  ensureHomeHreflang(isHome);

  if (isHome) {
    setSeoH1("Sorumatik — Yapay Zeka ile Ücretsiz Ödev ve Soru Çözümü");
    upsertJsonLd("sorm-category-schema", null);
    return;
  }

  if (isCategory) {
    const catHeading = document.querySelector(
      ".category-heading h1, .category-heading .category-name, .category-title-contents .category-name"
    );
    const rawTitle =
      (catHeading && catHeading.textContent.trim()) ||
      document.title
        .split(" Soru Çözümü")[0]
        .replace(/^En son\s+/i, "")
        .replace(/\s*-\s*Sorumatik.*$/i, "")
        .trim();
    const catName = rawTitle || "Ders Kategorisi";

    setSeoH1(`${catName} Soru Çözümü ve Ders Konuları`);

    const metaDesc = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const pageUrl = (canonical && canonical.href) || SITE_URL + path;

    upsertJsonLd("sorm-category-schema", {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${pageUrl}#collection`,
          url: pageUrl,
          name: `${catName} Soru Çözümü ve Konuları`,
          description:
            (metaDesc && metaDesc.content) ||
            `${catName} ders soruları ve adım adım çözümleri Sorumatik'te.`,
          inLanguage: "tr",
          isPartOf: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: catName, item: pageUrl },
          ],
        },
      ],
    });
    return;
  }

  upsertJsonLd("sorm-category-schema", null);
}

function cleanAuthor(author) {
  if (!author || typeof author !== "object") return;
  const name = (author.name || "").trim();
  if (EXPERT_AUTHORS.has(name.toLowerCase())) {
    author["@type"] = "Organization";
    author.name = `Sorumatik Eğitim Ekibi (${name})`;
    author.url = ORG_ABOUT_URL;
  } else if (typeof author.url === "string" && author.url.includes("/u/")) {
    delete author.url;
  }
}

function normalizeQaPageSchema() {
  if (!window.location.pathname.startsWith("/t/")) return;
  const scripts = document.querySelectorAll(
    'script[type="application/ld+json"]:not(#sorm-category-schema)'
  );
  scripts.forEach((script) => {
    try {
      const json = JSON.parse(script.textContent);
      if (json["@type"] !== "QAPage" || !json.mainEntity) return;
      let changed = false;
      const q = json.mainEntity;

      if (!q.text || !String(q.text).trim()) {
        const firstCooked = document.querySelector(".topic-post .cooked");
        const fallbackText =
          (firstCooked && firstCooked.textContent.trim().slice(0, 400)) ||
          q.name ||
          document.title;
        if (fallbackText) {
          q.text = fallbackText;
          changed = true;
        }
      }

      if (q.author) {
        cleanAuthor(q.author);
        changed = true;
      }

      const handleAnswers = (list) => {
        if (!list) return;
        const arr = Array.isArray(list) ? list : [list];
        arr.forEach((ans) => {
          if (ans && ans.author) {
            cleanAuthor(ans.author);
            changed = true;
          }
        });
      };

      handleAnswers(q.acceptedAnswer);
      handleAnswers(q.suggestedAnswer);

      if (changed) {
        script.textContent = JSON.stringify(json);
      }
    } catch (e) {
      // Ignore non-QAPage or malformed JSON-LD blocks
    }
  });
}

export default apiInitializer("1.8.0", (api) => {
  api.onPageChange(() => {
    requestAnimationFrame(() => {
      enhanceDiscoveryH1AndCategorySchema();
      normalizeQaPageSchema();
    });
  });
});
