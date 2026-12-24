// Updated sorumatik.co Theme Component 607 (Common -> JS)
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

const CATEGORY_GEO_GUIDES = {
  "/c/yks-tyt/6": {
    heading: "YKS TYT Soru Çözümü ve 2027 Hazırlık Rehberi",
    summary:
      "Sorumatik YKS TYT kategorisinde Türkçe, Temel Matematik, Geometri, Fizik, Kimya, Biyoloji, Tarih, Coğrafya, Felsefe ve Din Kültürü derslerinden 186.000+ çözümlü soru yer alır. ÖSYM 2027 resmî takvimine göre TYT 19 Haziran 2027, AYT ve YDT 20 Haziran 2027 tarihlerinde uygulanacaktır.",
    links: [
      { text: "2027 YKS Resmî Sayaç (19–20 Haziran)", url: "https://blog.sorumatik.co/yks-2027-sayac-tyt-2027-nezaman-geri-sayim/" },
      { text: "TYT Matematik İlk 12 Konu", url: "https://blog.sorumatik.co/tyt-matematik-ilk-12-konu-soru-dagilimi/" },
      { text: "YKS Puan ve Sıralama Hesaplama", url: "https://blog.sorumatik.co/yks-tyt-ayt-ydt-puan-hesaplama-ve-siralama-hesaplama/" },
      { text: "Trigonometrik Oranlar Problemleri", url: "https://blog.sorumatik.co/trigonometrik-oranlar-problemleri-cozumlu-sorular/" },
      { text: "2026–2027 Türkiye Öğrenci Soru Analizi (Veri Raporu)", url: "https://blog.sorumatik.co/turkiye-ogrenci-soru-analizi-2026-2027-sorumatik-veri-raporu/" },
    ],
    faqs: [
      { q: "2027 YKS (TYT-AYT-YDT) ne zaman yapılacak?", a: "ÖSYM 2027 sınav takvimine göre TYT 19 Haziran 2027 Cumartesi, AYT ve YDT 20 Haziran 2027 Pazar günü yapılacaktır. Başvurular 4 Şubat – 2 Mart 2027 tarihleri arasında alınacaktır." },
      { q: "Sorumatik'te YKS sorusu sormak ücretsiz mi?", a: "Evet. Çözemediğiniz TYT ve AYT sorularını yazılı veya fotoğraflı olarak ücretsiz paylaşabilir, adım adım açıklamalı çözümlere anında ulaşabilirsiniz." },
      { q: "TYT Matematikte ilk hangi konulardan başlanmalı?", a: "Temel Kavramlar, Sayı Basamakları, Rasyonel Sayılar, Üslü-Köklü Sayılar, Oran-Orantı ve Denklem Çözme'den oluşan TYT ilk 12 konu ile başlamak hem Problemler hem AYT için en sağlam temeli oluşturur." },
    ],
  },
  "/c/lgs/7": {
    heading: "LGS 8. Sınıf Soru Çözümü ve Hazırlık Rehberi",
    summary:
      "8. sınıf Liselere Geçiş Sistemi (LGS) öğrencileri için Türkçe, Matematik, Fen Bilimleri, T.C. İnkılap Tarihi, Din Kültürü ve İngilizce derslerinden 12.000+ yeni nesil çözümlü soru ve MEB kazanım desteği tek merkezde sunulur.",
    links: [
      { text: "LGS Puan ve Yüzdelik Dilim Hesaplama", url: "https://blog.sorumatik.co/lgs-puan-ve-yuzdelik-dilim-hesaplama-meb/" },
      { text: "2027 LGS Geri Sayım Sayacı", url: "https://blog.sorumatik.co/lgs-2027-sayac-lgs-2027-ne-zaman-geri-sayim/" },
      { text: "LGS Konuları ve Soru Dağılımı (MEB)", url: "https://blog.sorumatik.co/lgs-konulari-ve-soru-dagilimlari-pdf-meb/" },
      { text: "2026–2027 Türkiye Öğrenci Soru Analizi (Veri Raporu)", url: "https://blog.sorumatik.co/turkiye-ogrenci-soru-analizi-2026-2027-sorumatik-veri-raporu/" },
    ],
    faqs: [
      { q: "LGS'de hangi derslerden kaç soru sorulur?", a: "LGS Sözel bölümde 50 soru (Türkçe 20, İnkılap 10, Din Kültürü 10, Yabancı Dil 10), Sayısal bölümde 40 soru (Matematik 20, Fen Bilimleri 20) olmak üzere toplam 90 soru sorulur." },
      { q: "LGS yeni nesil soruları nasıl çözdürebilirim?", a: "Sorunun net fotoğrafını veya metnini Sorumatik LGS kategorisine ekleyerek adım adım açıklamalı çözümünü ücretsiz alabilirsiniz." },
    ],
  },
  "/c/lise/11": {
    heading: "Lise (9, 10, 11 ve 12. Sınıf) Ödev & MEB Kitap Çözümleri",
    summary:
      "9, 10, 11 ve 12. sınıf lise öğrencileri için Matematik, Fizik, Kimya, Biyoloji, Türk Dili ve Edebiyatı, Tarih ve Coğrafya derslerinde yazılı hazırlık soruları ile Türkiye Yüzyılı Maarif Modeli uyumlu MEB ders kitabı çözümleri.",
    links: [
      { text: "MEB Ders Kitabı Cevapları Ana Dizini", url: "https://sorumatik.co/c/ders-kitabi-cevaplari-ve-cozum-rehberleri/174" },
      { text: "Takdir ve Teşekkür Hesaplama", url: "https://blog.sorumatik.co/takdir-tesekkur-hesaplama/" },
      { text: "YKS OBP Okul Puanı Hesaplama", url: "https://blog.sorumatik.co/yks-obp-okul-puani-hesaplama-diploma-notu-hesaplama/" },
    ],
    faqs: [
      { q: "Lise MEB ders kitabı cevaplarını nasıl bulabilirim?", a: "MEB Ders Kitabı Cevapları kategorisinde sınıf ve ders adına göre ünite ve sayfa bazlı çözümlere ulaşabilir, eksik kalan soruları doğrudan sorabilirsiniz." },
      { q: "Lise yazılılarına Sorumatik ile nasıl hazırlanabilirim?", a: "İlgili sınıf ve ders etiketinden çıkmış yazılı sorularını inceleyebilir, takıldığınız soruları yükleyerek adım adım çözüm alabilirsiniz." },
    ],
  },
  "/c/ortaokul/10": {
    heading: "Ortaokul (5, 6, 7 ve 8. Sınıf) Ödev & Ders Desteği",
    summary:
      "5, 6, 7 ve 8. sınıf ortaokul öğrencileri için Matematik, Fen Bilimleri, Türkçe, Sosyal Bilgiler ve İngilizce derslerinde ücretsiz ödev yardımı, performans görevi şablonları ve MEB ders kitabı çözümleri.",
    links: [
      { text: "Okullar Açılalı Kaç Hafta Oldu? (Canlı Sayaç)", url: "https://blog.sorumatik.co/okullar-acilali-kac-hafta-oldu-sayac/" },
      { text: "Wikiloji Nedir, Nasıl Yapılır?", url: "https://blog.sorumatik.co/wikiloji-nedir-nasil-yapilir-ornekleri/" },
      { text: "Takdir ve Teşekkür Belgesi Hesaplama", url: "https://blog.sorumatik.co/takdir-tesekkur-hesaplama/" },
    ],
    faqs: [
      { q: "Ortaokul ödev soruları ne kadar sürede çözülür?", a: "Sorumatik yapay zeka destekli çözüm motoru ve eğitim topluluğu sayesinde ortaokul ödev sorularına saniyeler içinde adım adım açıklama sunulur." },
      { q: "5-8. sınıf MEB ders kitabı çözümleri mevcut mu?", a: "Evet, 5, 6, 7 ve 8. sınıf Türkçe, Matematik ve Fen Bilimleri MEB ders kitabı çözüm rehberleri ücretsiz olarak yayınlanmaktadır." },
    ],
  },
};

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

function hardenOrderParamLinks() {
  document.querySelectorAll('a[href*="order="], a[href*="filter="]').forEach((a) => {
    const rel = (a.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
    if (!rel.includes("nofollow")) {
      rel.push("nofollow");
      a.setAttribute("rel", rel.join(" "));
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

function mountCategoryBottomGuide(path) {
  const existing = document.getElementById("sorm-cat-geo-guide");
  const normalized = path.replace(/\/+$/, "");
  const guide = CATEGORY_GEO_GUIDES[normalized];

  if (!guide) {
    if (existing) existing.remove();
    return null;
  }

  if (existing && existing.dataset.path === normalized) {
    return guide;
  }
  if (existing) existing.remove();

  const listArea = document.getElementById("list-area");
  if (!listArea) return guide;

  const section = document.createElement("section");
  section.id = "sorm-cat-geo-guide";
  section.className = "sorm-cat-geo-guide";
  section.dataset.path = normalized;

  const linksHtml = guide.links
    .map((l) => `<a class="sorm-cat-geo-guide__chip" href="${l.url}">${l.text}</a>`)
    .join("");
  const faqsHtml = guide.faqs
    .map(
      (f) =>
        `<details class="sorm-cat-geo-guide__faq"><summary>${f.q}</summary><p>${f.a}</p></details>`
    )
    .join("");

  section.innerHTML = `
    <h2 class="sorm-cat-geo-guide__title">${guide.heading}</h2>
    <p class="sorm-cat-geo-guide__summary">${guide.summary}</p>
    <div class="sorm-cat-geo-guide__links">${linksHtml}</div>
    <div class="sorm-cat-geo-guide__faqs">${faqsHtml}</div>
  `;

  listArea.insertAdjacentElement("afterend", section);
  return guide;
}

function enhanceDiscoveryH1AndCategorySchema() {
  const path = window.location.pathname || "/";
  const isHome =
    path === "/" || path === "/latest" || path === "/top" || path === "/categories";
  const isCategory = path.startsWith("/c/");

  ensureHomeHreflang(isHome);
  hardenOrderParamLinks();

  if (isHome) {
    setSeoH1("Sorumatik — Yapay Zeka ile Ücretsiz Ödev ve Soru Çözümü");
    mountCategoryBottomGuide(path);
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
    const guide = mountCategoryBottomGuide(path);

    const metaDesc = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const pageUrl = (canonical && canonical.href) || SITE_URL + path;

    const graph = [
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
    ];

    if (guide && guide.faqs && guide.faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
    }

    upsertJsonLd("sorm-category-schema", {
      "@context": "https://schema.org",
      "@graph": graph,
    });
    return;
  }

  mountCategoryBottomGuide(path);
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

const scheduleIdle = (fn) => {
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(fn, { timeout: 600 });
  } else {
    setTimeout(fn, 1);
  }
};

export default apiInitializer("1.8.0", (api) => {
  let isFirstPageView = true;
  api.onPageChange((url, title) => {
    if (isFirstPageView) {
      isFirstPageView = false;
    } else if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: url || window.location.pathname + window.location.search,
        page_title: title || document.title,
      });
    }
    scheduleIdle(() => {
      enhanceDiscoveryH1AndCategorySchema();
      normalizeQaPageSchema();
    });
  });
});
