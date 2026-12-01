// Google Tag Manager n'est chargé qu'après acceptation des cookies (RGPD).
const GTM_ID = "GTM-PMCJJGDX";

// Clé versionnée : un accord donné avant l'ajout de Google Ads ne vaut pas pour lui.
export const CONSENT_KEY = "vf_cookie_consent_v3";

declare global {
  interface Window { dataLayer?: unknown[] }
}

let loaded = false;

// Consent Mode : Google exige que les commandes soient poussées sous forme d'objet `arguments`.
function gtag(..._args: unknown[]) {
  window.dataLayer!.push(arguments);
}

export function loadGtm() {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  const denied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };
  gtag("consent", "default", denied);
  // Mesure uniquement : la personnalisation des annonces reste refusée.
  gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", analytics_storage: "granted" });
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

// Conversion Google Ads : demande envoyée. Aucune donnée personnelle n'est transmise.
export function trackReservation() {
  if (localStorage.getItem(CONSENT_KEY) !== "accepted") return;
  window.dataLayer?.push({ event: "reservation_envoyee" });
}

// Retrait du consentement : efface les cookies Google Analytics et Google Ads déjà déposés.
export function deleteAnalyticsCookies() {
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^(_ga($|_)|_gcl_|_gac_)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
  }
}
