// Génère après le build un fichier HTML par page (contenu + métadonnées), robots.txt et sitemap.xml.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render, ROUTES, ZONES, NOT_FOUND, SITE_URL } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "VF Business",
  description: ROUTES.home.description,
  url: `${SITE_URL}/`,
  telephone: "+33766393975",
  email: "contact@vtc-vfbusiness.fr",
  logo: `${SITE_URL}/images/apple-touch-icon.png`,
  image: `${SITE_URL}/images/og.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Roquebrune-sur-Argens",
    postalCode: "83520",
    addressCountry: "FR",
  },
  areaServed: [
    ...Object.values(ZONES).map((z) => ({ "@type": z.isDepartement ? "AdministrativeArea" : "City", name: z.name })),
    { "@type": "City", name: "Monaco" },
  ],
  openingHours: "Mo-Su 00:00-23:59",
};

function page(path, { title, description }, extraHead) {
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(description)}" />`)
    .replace("</head>", () => `${extraHead}\n    </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
}

for (const route of Object.values(ROUTES)) {
  const url = SITE_URL + route.path;
  const head = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:site_name" content="VF Business" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/images/og.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(business)}</script>`,
  ].join("\n      ");
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  writeFileSync(`dist/${file}`, page(route.path, route, head));
}

writeFileSync("dist/404.html", page("/404", NOT_FOUND, '<meta name="robots" content="noindex" />'));
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    Object.values(ROUTES).map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join("\n") +
    `\n</urlset>\n`,
);
rmSync("dist-ssr", { recursive: true, force: true });
