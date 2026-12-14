// Pages locales (référencement). Chaque zone doit garder un contenu qui lui est propre :
// des pages copiées-collées avec seulement le nom de la ville changé sont pénalisées par Google.
// Les distances et durées sont indicatives, hors trafic.

export type Departement = "var" | "alpes-maritimes";

export type ZoneId =
  | "chauffeur-prive-var"
  | "chauffeur-prive-alpes-maritimes"
  | "chauffeur-prive-nice"
  | "chauffeur-prive-cannes"
  | "chauffeur-prive-antibes"
  | "chauffeur-prive-grasse"
  | "chauffeur-prive-menton"
  | "chauffeur-prive-toulon"
  | "chauffeur-prive-hyeres"
  | "chauffeur-prive-frejus-saint-raphael"
  | "chauffeur-prive-saint-tropez"
  | "chauffeur-prive-draguignan";

export type Zone = {
  name: string;
  departement: Departement;
  isDepartement?: boolean;
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  intro: string[];
  trajets: [string, string][];
  faq: [string, string][];
  communes: string[];
};

export const ZONES: Record<ZoneId, Zone> = {
  "chauffeur-prive-var": {
    name: "Var",
    departement: "var",
    isDepartement: true,
    title: "Chauffeur privé VTC dans le Var (83) | VF Business",
    description: "Chauffeur privé VTC dans le Var : Toulon, Hyères, Fréjus, Saint-Raphaël, Saint-Tropez, Draguignan, Brignoles, Bandol. Devis en moins de 24 h.",
    h1: "Chauffeur privé dans le Var",
    subtitle: "Du littoral à l'arrière-pays, de Toulon à Saint-Raphaël",
    intro: [
      "Installée à Roquebrune-sur-Argens, VF Business assure vos trajets avec chauffeur dans tout le Var : transferts vers les aéroports de Toulon-Hyères et de Nice, prises en charge en gare, mise à disposition à la journée et soirées.",
      "Entre les plages du littoral, les domaines viticoles de l'intérieur et des liaisons en transports en commun parfois limitées, un chauffeur réservé à l'avance vous évite la voiture de location et la recherche d'une place.",
    ],
    trajets: [
      ["Fréjus – Aéroport Nice Côte d'Azur", "environ 1 h"],
      ["Saint-Tropez – Aéroport Nice Côte d'Azur", "environ 1 h 45"],
      ["Hyères – Aéroport Toulon-Hyères", "environ 15 min"],
      ["Draguignan – Gare des Arcs-Draguignan", "environ 20 min"],
    ],
    faq: [
      ["Intervenez-vous dans les villages de l'arrière-pays ?", "Oui. Indiquez l'adresse exacte dans votre demande de devis, y compris pour un domaine ou une villa isolée."],
      ["Depuis quels aéroports assurez-vous les transferts ?", "Toulon-Hyères et Nice Côte d'Azur, ainsi que toutes les gares SNCF du département."],
    ],
    communes: ["Toulon", "La Seyne-sur-Mer", "Six-Fours-les-Plages", "Hyères", "Le Lavandou", "Saint-Tropez", "Sainte-Maxime", "Fréjus", "Saint-Raphaël", "Roquebrune-sur-Argens", "Draguignan", "Brignoles", "Sanary-sur-Mer", "Bandol"],
  },
  "chauffeur-prive-alpes-maritimes": {
    name: "Alpes-Maritimes",
    departement: "alpes-maritimes",
    isDepartement: true,
    title: "Chauffeur privé VTC dans les Alpes-Maritimes (06) | VF Business",
    description: "Chauffeur privé VTC dans le 06 : Nice, Cannes, Antibes, Grasse, Menton, Cagnes-sur-Mer, Vence, Mandelieu. Aéroport et événements, 24h/7j.",
    h1: "Chauffeur privé dans les Alpes-Maritimes",
    subtitle: "De Cannes à Menton, jusqu'à Monaco",
    intro: [
      "VF Business vous conduit dans toutes les Alpes-Maritimes : arrivée à l'aéroport Nice Côte d'Azur, rendez-vous à Sophia Antipolis, congrès à Cannes ou soirée à Monaco.",
      "Sur la bande côtière, la circulation et le stationnement pèsent vite sur un agenda. Avec un chauffeur, le temps de trajet redevient un temps utile, pour préparer une réunion ou simplement profiter de la route.",
    ],
    trajets: [
      ["Aéroport de Nice – Cannes", "environ 35 min"],
      ["Aéroport de Nice – Antibes", "environ 25 min"],
      ["Aéroport de Nice – Monaco", "environ 40 min"],
      ["Aéroport de Nice – Menton", "environ 45 min"],
    ],
    faq: [
      ["Suivez-vous les vols à l'arrivée à Nice ?", "Oui, le suivi de vol en temps réel permet d'ajuster la prise en charge en cas d'avance ou de retard."],
      ["Assurez-vous les trajets vers Monaco et l'Italie ?", "Oui. Précisez la destination dans votre demande de devis : les longues distances sont possibles."],
    ],
    communes: ["Nice", "Cannes", "Antibes", "Juan-les-Pins", "Grasse", "Menton", "Cagnes-sur-Mer", "Saint-Laurent-du-Var", "Mandelieu-la-Napoule", "Mougins", "Valbonne", "Villefranche-sur-Mer", "Beaulieu-sur-Mer", "Vence"],
  },
  "chauffeur-prive-nice": {
    name: "Nice",
    departement: "alpes-maritimes",
    title: "Chauffeur privé VTC à Nice et aéroport | VF Business",
    description: "Chauffeur privé à Nice, Saint-Laurent-du-Var et Villefranche-sur-Mer : aéroport, gare, port et mise à disposition. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Nice",
    subtitle: "Aéroport, gare, port et centre-ville",
    intro: [
      "À la sortie du terminal 1 ou du terminal 2, votre chauffeur vous attend et vous conduit à votre hôtel sur la Promenade des Anglais, à votre location dans le Vieux-Nice ou sur les hauteurs de Cimiez.",
      "Croisière au départ du port Lympia, train à Nice-Ville, rendez-vous dans le quartier d'affaires de l'Arénas : le trajet est organisé à l'avance, bagages compris. Pendant le Carnaval, en février, réserver tôt est conseillé car plusieurs axes du centre sont fermés.",
    ],
    trajets: [
      ["Aéroport – centre de Nice", "environ 20 min"],
      ["Nice – Cannes", "environ 45 min"],
      ["Nice – Monaco", "environ 35 min"],
      ["Nice – Saint-Tropez", "environ 1 h 45"],
    ],
    faq: [
      ["Où me retrouve le chauffeur à l'aéroport de Nice ?", "Le point de rencontre est convenu avec vous à la réservation, selon votre terminal d'arrivée."],
      ["Et si mon vol est en retard ?", "Le vol est suivi en temps réel et l'heure de prise en charge est ajustée."],
    ],
    communes: ["Promenade des Anglais", "Vieux-Nice", "Cimiez", "Port Lympia", "Arénas", "Saint-Laurent-du-Var", "Villefranche-sur-Mer"],
  },
  "chauffeur-prive-cannes": {
    name: "Cannes",
    departement: "alpes-maritimes",
    title: "Chauffeur privé VTC à Cannes : congrès et aéroport | VF Business",
    description: "Chauffeur privé à Cannes, Le Cannet, Mougins et Mandelieu : aéroport de Nice, congrès, soirées et mise à disposition. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Cannes",
    subtitle: "Croisette, Palais des Festivals et soirées",
    intro: [
      "Festival de Cannes en mai, MIPIM en mars, Cannes Lions en juin : pendant les grands rendez-vous, taxis et stationnement deviennent rares. La mise à disposition vous garantit un véhicule et un chauffeur pour enchaîner rendez-vous, déjeuners et soirées.",
      "Nous assurons aussi les arrivées depuis l'aéroport de Nice ou l'aérodrome de Cannes-Mandelieu, la gare de Cannes et les villas de la Californie, du Cannet ou de Mougins.",
    ],
    trajets: [
      ["Aéroport de Nice – Croisette", "environ 35 min"],
      ["Cannes-Mandelieu – centre de Cannes", "environ 15 min"],
      ["Cannes – Monaco", "environ 1 h"],
      ["Cannes – Saint-Tropez", "environ 1 h 30"],
    ],
    faq: [
      ["Peut-on réserver un chauffeur pour toute la durée d'un congrès ?", "Oui, la mise à disposition se réserve à l'heure ou à la journée (4 h minimum), sur un ou plusieurs jours."],
      ["Quand réserver pour le Festival de Cannes ?", "Le plus tôt possible : la demande est très forte pendant toute la quinzaine."],
    ],
    communes: ["La Croisette", "Le Suquet", "La Californie", "Le Cannet", "Mougins", "Mandelieu-la-Napoule", "Théoule-sur-Mer"],
  },
  "chauffeur-prive-antibes": {
    name: "Antibes",
    departement: "alpes-maritimes",
    title: "Chauffeur privé VTC à Antibes et Juan-les-Pins | VF Business",
    description: "Chauffeur privé à Antibes, Juan-les-Pins, Biot, Valbonne et Villeneuve-Loubet : aéroport de Nice, Sophia Antipolis. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Antibes et Juan-les-Pins",
    subtitle: "Cap d'Antibes, Port Vauban et Sophia Antipolis",
    intro: [
      "Équipages et propriétaires au Port Vauban, vacanciers du Cap d'Antibes, collaborateurs en mission à Sophia Antipolis : nous organisons vos transferts depuis l'aéroport de Nice comme vos trajets du quotidien.",
      "En juillet, pendant Jazz à Juan, un chauffeur vous dépose au plus près et revient vous chercher à la fin du concert.",
    ],
    trajets: [
      ["Aéroport de Nice – Antibes", "environ 25 min"],
      ["Aéroport de Nice – Sophia Antipolis", "environ 30 min"],
      ["Antibes – Cannes", "environ 25 min"],
      ["Antibes – Monaco", "environ 50 min"],
    ],
    faq: [
      ["Proposez-vous des trajets réguliers vers Sophia Antipolis ?", "Oui, pour un collaborateur, un visiteur ou une équipe de passage. Indiquez les jours et horaires dans votre demande."],
      ["Pouvez-vous récupérer des bagages au Port Vauban ?", "Oui, nous proposons aussi la récupération et la livraison de bagages et d'effets personnels."],
    ],
    communes: ["Juan-les-Pins", "Cap d'Antibes", "Sophia Antipolis", "Valbonne", "Biot", "Villeneuve-Loubet", "Vallauris"],
  },
  "chauffeur-prive-grasse": {
    name: "Grasse",
    departement: "alpes-maritimes",
    title: "Chauffeur privé VTC à Grasse et pays grassois | VF Business",
    description: "Chauffeur privé à Grasse, Mouans-Sartoux, Valbonne, Mougins et Peymeinade : aéroport de Nice, mariages, séminaires. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Grasse",
    subtitle: "Parfumeries, bastides et villages perchés",
    intro: [
      "Le pays grassois concentre domaines de réception et villages perchés, souvent loin des gares. Pour un mariage ou un séminaire, votre chauffeur assure l'aller comme le retour de nuit, sans que personne ait à conduire.",
      "Nous proposons aussi la mise à disposition pour découvrir les parfumeries de Grasse, Gourdon ou Saint-Paul-de-Vence à votre rythme.",
    ],
    trajets: [
      ["Aéroport de Nice – Grasse", "environ 45 min"],
      ["Grasse – Cannes", "environ 30 min"],
      ["Grasse – Saint-Paul-de-Vence", "environ 40 min"],
      ["Grasse – Monaco", "environ 1 h 10"],
    ],
    faq: [
      ["Pouvez-vous transporter les invités d'un mariage ?", "Oui, par trajets successifs de 4 passagers maximum. Précisez le nombre d'invités et les horaires pour que nous établissions le devis."],
      ["Proposez-vous des excursions à la journée ?", "Oui, en mise à disposition (4 h minimum), avec l'itinéraire de votre choix."],
    ],
    communes: ["Mouans-Sartoux", "Mougins", "Valbonne", "Châteauneuf-Grasse", "Cabris", "Peymeinade", "Saint-Vallier-de-Thiey"],
  },
  "chauffeur-prive-menton": {
    name: "Menton",
    departement: "alpes-maritimes",
    title: "Chauffeur privé VTC à Menton et Cap-Martin | VF Business",
    description: "Chauffeur privé à Menton, Roquebrune-Cap-Martin, Beausoleil, Cap-d'Ail et Èze : aéroport de Nice, Monaco, Italie. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Menton",
    subtitle: "Aux portes de Monaco et de l'Italie",
    intro: [
      "Depuis Menton ou Roquebrune-Cap-Martin, nous vous conduisons à l'aéroport de Nice, à Monaco pour le travail ou une soirée, et de l'autre côté de la frontière vers Vintimille ou Sanremo.",
      "Pendant la Fête du Citron, en février, la circulation en centre-ville est fortement modifiée : convenir à l'avance d'un point de prise en charge évite l'attente.",
    ],
    trajets: [
      ["Aéroport de Nice – Menton", "environ 45 min"],
      ["Menton – Monaco", "environ 20 min"],
      ["Menton – Sanremo", "environ 40 min"],
      ["Menton – Cannes", "environ 1 h 10"],
    ],
    faq: [
      ["Allez-vous jusqu'en Italie ?", "Oui, les trajets longue distance et transfrontaliers sont possibles sur devis."],
      ["Puis-je réserver un retour tardif depuis Monaco ?", "Oui, le service est disponible 24h/24 et 7j/7 sur réservation."],
    ],
    communes: ["Garavan", "Roquebrune-Cap-Martin", "Beausoleil", "Cap-d'Ail", "Èze", "Gorbio", "Sainte-Agnès"],
  },
  "chauffeur-prive-toulon": {
    name: "Toulon",
    departement: "var",
    title: "Chauffeur privé VTC à Toulon : gare, port, aéroport | VF Business",
    description: "Chauffeur privé à Toulon, La Valette, La Garde, La Seyne et Six-Fours : gare, port, aéroport de Toulon-Hyères. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Toulon",
    subtitle: "Gare, port et aéroports",
    intro: [
      "Arrivée en TGV, départ en ferry vers la Corse, vol depuis Toulon-Hyères ou Nice : votre chauffeur assure la correspondance avec vos bagages.",
      "Pour les professionnels, nous organisons les déplacements entre Toulon, La Valette, Ollioules et La Seyne-sur-Mer : visites de sites, réunions successives, accueil de collaborateurs.",
    ],
    trajets: [
      ["Toulon – Aéroport Toulon-Hyères", "environ 25 min"],
      ["Toulon – Hyères", "environ 25 min"],
      ["Toulon – Bandol", "environ 25 min"],
      ["Toulon – Aéroport de Nice", "environ 1 h 45"],
    ],
    faq: [
      ["Assurez-vous les départs très matinaux ?", "Oui, sur réservation, à toute heure du jour et de la nuit."],
      ["Proposez-vous la mise à disposition pour des rendez-vous professionnels ?", "Oui, à l'heure ou à la journée, avec un minimum de 4 h."],
    ],
    communes: ["Le Mourillon", "La Valette-du-Var", "La Garde", "La Seyne-sur-Mer", "Six-Fours-les-Plages", "Ollioules", "Sanary-sur-Mer"],
  },
  "chauffeur-prive-hyeres": {
    name: "Hyères",
    departement: "var",
    title: "Chauffeur privé VTC à Hyères et aéroport | VF Business",
    description: "Chauffeur privé à Hyères, La Londe, Bormes, Le Lavandou et Carqueiranne : aéroport Toulon-Hyères, Giens, Porquerolles. Devis sous 24 h.",
    h1: "Chauffeur privé VTC à Hyères",
    subtitle: "Aéroport Toulon-Hyères, Giens et les îles d'Or",
    intro: [
      "Dès votre atterrissage à Toulon-Hyères, nous vous conduisons à votre hébergement à Hyères, sur la presqu'île de Giens, à Bormes-les-Mimosas ou au Lavandou.",
      "Pour une journée à Porquerolles, nous vous déposons à l'embarcadère de la Tour Fondue et revenons à l'heure de votre bateau retour, sans file d'attente au parking en plein été.",
    ],
    trajets: [
      ["Aéroport Toulon-Hyères – centre de Hyères", "environ 15 min"],
      ["Aéroport Toulon-Hyères – Le Lavandou", "environ 30 min"],
      ["Hyères – La Tour Fondue", "environ 20 min"],
      ["Hyères – Saint-Tropez", "environ 1 h 15"],
    ],
    faq: [
      ["Pouvez-vous fournir un siège enfant ?", "Oui, sur demande. Indiquez l'âge de l'enfant lors de la réservation."],
      ["Acceptez-vous les animaux ?", "Oui, le transport d'animaux fait partie de nos services. Signalez-le dans votre demande."],
    ],
    communes: ["Giens", "L'Ayguade", "La Londe-les-Maures", "Bormes-les-Mimosas", "Le Lavandou", "Carqueiranne", "Le Pradet"],
  },
  "chauffeur-prive-frejus-saint-raphael": {
    name: "Fréjus et Saint-Raphaël",
    departement: "var",
    title: "Chauffeur privé VTC à Fréjus et Saint-Raphaël | VF Business",
    description: "Chauffeur privé à Fréjus, Saint-Raphaël, Roquebrune-sur-Argens et Puget-sur-Argens : gare, aéroport de Nice, soirées. Devis sous 24 h.",
    h1: "Chauffeur privé VTC à Fréjus et Saint-Raphaël",
    subtitle: "Notre secteur, au pied de l'Estérel",
    intro: [
      "VF Business est installée à Roquebrune-sur-Argens : Fréjus, Saint-Raphaël, Puget-sur-Argens et Les Issambres sont notre terrain quotidien.",
      "Arrivée en TGV à Saint-Raphaël-Valescure, vol à Nice, dîner au port ou golf à Valescure : un interlocuteur local qui connaît les accès et les ralentissements de l'été.",
    ],
    trajets: [
      ["Fréjus – Aéroport de Nice", "environ 1 h"],
      ["Gare de Saint-Raphaël – Les Issambres", "environ 25 min"],
      ["Saint-Raphaël – Cannes", "environ 45 min"],
      ["Fréjus – Saint-Tropez", "environ 1 h"],
    ],
    faq: [
      ["Venez-vous me chercher à la gare de Saint-Raphaël-Valescure ?", "Oui, communiquez votre numéro de train et votre heure d'arrivée à la réservation."],
      ["Assurez-vous les retours de soirée ?", "Oui, de nuit comme de jour, sur réservation."],
    ],
    communes: ["Fréjus-Plage", "Valescure", "Boulouris", "Agay", "Roquebrune-sur-Argens", "Les Issambres", "Puget-sur-Argens"],
  },
  "chauffeur-prive-saint-tropez": {
    name: "Saint-Tropez",
    departement: "var",
    title: "Chauffeur privé VTC à Saint-Tropez et son golfe | VF Business",
    description: "Chauffeur privé à Saint-Tropez, Ramatuelle, Gassin, Grimaud, Cogolin et Sainte-Maxime : aéroport de Nice, soirées. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Saint-Tropez",
    subtitle: "Golfe de Saint-Tropez, Pampelonne et soirées",
    intro: [
      "Sans gare ni accès rapide, la presqu'île se rejoint par la route. Nous assurons vos transferts depuis les aéroports de Nice et de Toulon-Hyères jusqu'à votre villa, hôtel ou port.",
      "Sur place, la mise à disposition vous emmène déjeuner à Pampelonne, dîner au village et rentrer à Ramatuelle ou Gassin sans chercher de parking. En été et pendant les Voiles de Saint-Tropez, prévoyez une marge confortable.",
    ],
    trajets: [
      ["Aéroport de Nice – Saint-Tropez", "environ 1 h 45"],
      ["Aéroport Toulon-Hyères – Saint-Tropez", "environ 1 h 15"],
      ["Saint-Tropez – Pampelonne", "environ 15 min"],
      ["Saint-Tropez – Gare des Arcs-Draguignan", "environ 1 h"],
    ],
    faq: [
      ["Combien de temps prévoir en juillet et août ?", "La circulation dans le golfe peut doubler la durée d'un trajet. Nous fixons l'heure de départ avec vous en conséquence."],
      ["Peut-on réserver pour toute une soirée ?", "Oui, en mise à disposition (4 h minimum) : le chauffeur reste disponible pour le retour."],
    ],
    communes: ["Ramatuelle", "Gassin", "Grimaud", "Port Grimaud", "Cogolin", "Sainte-Maxime", "La Croix-Valmer"],
  },
  "chauffeur-prive-draguignan": {
    name: "Draguignan",
    departement: "var",
    title: "Chauffeur privé VTC à Draguignan et Les Arcs | VF Business",
    description: "Chauffeur privé à Draguignan, Les Arcs, Lorgues, Le Muy et Vidauban : gare TGV, aéroport de Nice, mariages. Devis en moins de 24 h.",
    h1: "Chauffeur privé VTC à Draguignan",
    subtitle: "Dracénie, vignobles et gare des Arcs",
    intro: [
      "Nous assurons la liaison entre la gare TGV des Arcs-Draguignan et votre destination en Dracénie ou dans le Haut-Var, où les transports en commun se font rares en soirée.",
      "Mariage dans un domaine près de Lorgues, dégustation autour des Arcs, séminaire au vert : votre chauffeur vous attend et vous ramène, quelle que soit l'heure prévue.",
    ],
    trajets: [
      ["Draguignan – Gare des Arcs", "environ 20 min"],
      ["Draguignan – Aéroport de Nice", "environ 1 h 10"],
      ["Draguignan – Saint-Tropez", "environ 1 h 10"],
      ["Draguignan – Fréjus", "environ 35 min"],
    ],
    faq: [
      ["Desservez-vous les domaines viticoles isolés ?", "Oui. Envoyez l'adresse ou la localisation du domaine avec votre demande de devis."],
      ["Puis-je faire livrer un pli ou un bagage ?", "Oui, nous assurons aussi la livraison de colis et d'effets personnels."],
    ],
    communes: ["Les Arcs", "Trans-en-Provence", "Lorgues", "Flayosc", "Le Muy", "Vidauban", "Figanières"],
  },
};

export const ZONE_IDS = Object.keys(ZONES) as ZoneId[];
export const DEPARTEMENTS: ZoneId[] = ["chauffeur-prive-var", "chauffeur-prive-alpes-maritimes"];
export const isZone = (page: string): page is ZoneId => page in ZONES;
export const villesDe = (departement: Departement) =>
  ZONE_IDS.filter((id) => !ZONES[id].isDepartement && ZONES[id].departement === departement);
