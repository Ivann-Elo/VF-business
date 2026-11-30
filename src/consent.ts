// Google Tag Manager n'est chargé qu'après acceptation des cookies (RGPD).
const GTM_ID = "GTM-PMCJJGDX";

// Clé versionnée : un accord donné avant l'ajout de GTM ne vaut pas pour lui.
export const CONSENT_KEY = "vf_cookie_consent_v2";

declare global {
  interface Window { dataLayer?: unknown[] }
}

let loaded = false;

export function loadGtm() {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

// Retrait du consentement : efface les cookies Google Analytics déjà déposés.
export function deleteAnalyticsCookies() {
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
  }
}
