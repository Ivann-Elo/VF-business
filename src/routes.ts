import type { Page } from "./types";
import { ZONES, ZONE_IDS, type ZoneId } from "./zones";

export const SITE_URL = "https://vtc-vfbusiness.fr";

export const ROUTES: Record<Exclude<Page, "not-found">, { path: string; title: string; description: string }> = {
  ...(Object.fromEntries(
    ZONE_IDS.map((id) => [id, { path: `/${id}`, title: ZONES[id].title, description: ZONES[id].description }]),
  ) as Record<ZoneId, { path: string; title: string; description: string }>),
  home: {
    path: "/",
    title: "Chauffeur privé VTC Nice, Cannes, Toulon et Saint-Tropez",
    description: "Chauffeur privé VTC dans le Var et les Alpes-Maritimes : aéroports, gares, mise à disposition, soirées. Devis en moins de 24 h, disponible 24h/7j.",
  },
  services: {
    path: "/services",
    title: "Transferts aéroport et mise à disposition | VF Business",
    description: "Transferts aéroports de Nice et Toulon-Hyères, longues distances, mise à disposition, mariages, galas et transport professionnel avec chauffeur privé.",
  },
  vehicule: {
    path: "/vehicule",
    title: "BYD Seal U avec chauffeur sur la Côte d'Azur | VF Business",
    description: "Voyagez à bord d'un BYD Seal U avec chauffeur : jusqu'à 4 passagers, 4 valises moyennes, climatisation, ports USB et toit panoramique.",
  },
  devis: {
    path: "/devis",
    title: "Devis chauffeur privé VTC, Côte d'Azur | VF Business",
    description: "Demandez votre devis de chauffeur privé : trajet, date, passagers et bagages. Réponse personnalisée en moins de 24 heures.",
  },
  about: {
    path: "/a-propos",
    title: "À propos de VF Business, chauffeur privé sur la Côte d'Azur",
    description: "VF Business accompagne particuliers, professionnels et voyageurs internationaux sur la Côte d'Azur avec confort, discrétion et ponctualité.",
  },
  "mentions-legales": {
    path: "/mentions-legales",
    title: "Mentions légales | VF Business",
    description: "Mentions légales du site VF Business, service de chauffeur privé sur la Côte d'Azur.",
  },
  confidentialite: {
    path: "/confidentialite",
    title: "Politique de confidentialité et cookies | VF Business",
    description: "Comment VF Business traite vos données personnelles et utilise les cookies.",
  },
  cgv: {
    path: "/cgv",
    title: "Conditions générales de vente | VF Business",
    description: "Conditions générales de vente des prestations de chauffeur privé VF Business.",
  },
};

export const NOT_FOUND = { title: "Page introuvable | VF Business", description: "Cette page n'existe pas." };

export const pathOf = (page: Page) => (page === "not-found" ? "/" : ROUTES[page].path);

export function pageOf(pathname: string): Page {
  const path = pathname.replace(/(\.html)?\/*$/, "") || "/";
  if (path === "/index") return "home";
  const found = Object.entries(ROUTES).find(([, r]) => r.path === path);
  return found ? (found[0] as Page) : "not-found";
}
