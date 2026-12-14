import { PageLink } from "../components/PageLink";
import { ZoneLinks } from "../components/ZoneLinks";
import { W } from "../components/WireframeUI";
import { Breadcrumb } from "../components/layout/Breadcrumb";
import { SecondaryHero } from "../components/layout/SecondaryHero";
import { CtaBanner } from "../components/layout/CtaBanner";
import { DEPARTEMENTS, ZONES, villesDe, type ZoneId } from "../zones";
import type { Page } from "../types";

export function ZonePage({ id, onNav }: { id: ZoneId; onNav: (p: Page) => void }) {
  const zone = ZONES[id];
  const departement: ZoneId = `chauffeur-prive-${zone.departement}`;
  const voisines = zone.isDepartement
    ? [...villesDe(zone.departement), ...DEPARTEMENTS.filter((d) => d !== id)]
    : [departement, ...villesDe(zone.departement).filter((v) => v !== id)];

  return (
    <main className="bg-noir">
      <Breadcrumb items={zone.isDepartement ? ["Accueil", zone.name] : ["Accueil", ZONES[departement].name, zone.name]} />
      <SecondaryHero image="/images/coteAzurByNight.webp" title={zone.h1} subtitle={zone.subtitle} />

      <section className="px-4 md:px-10 py-16">
        <div className="max-w-3xl mx-auto">
          {zone.intro.map((p) => (
            <p key={p} className="text-sm md:text-base text-neutral-300 mb-5 leading-relaxed">{p}</p>
          ))}
          <div className="flex flex-col md:flex-row gap-3 mt-8">
            <PageLink to="devis" onNav={onNav} className="inline-block text-center btn-gold px-8 py-4 text-xs uppercase">
              Demander un devis
            </PageLink>
            <PageLink to="services" onNav={onNav} className="inline-block text-center btn-outline-gold px-8 py-4 text-xs uppercase">
              Nos services
            </PageLink>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-10 py-16 bg-noir-soft border-y border-gold/10">
        <div className="text-center mb-10">
          <W.SectionLabel>Trajets fréquents</W.SectionLabel>
          <h2 className="font-serif text-3xl text-white">Vos transferts : {zone.name}</h2>
          <p className="text-xs text-neutral-500 mt-3">Durées indicatives, hors trafic</p>
        </div>
        <div className="max-w-3xl mx-auto border border-gold/20 bg-noir-card">
          {zone.trajets.map(([trajet, duree]) => (
            <div key={trajet} className="flex flex-col gap-1 md:flex-row md:justify-between px-4 md:px-6 py-4 border-b last:border-b-0 border-neutral-800">
              <span className="text-sm text-white font-serif">{trajet}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-gold/80">{duree}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-10 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl md:text-3xl text-white mb-8 text-center">Questions fréquentes</h2>
          {zone.faq.map(([question, reponse]) => (
            <div key={question} className="mb-6">
              <h3 className="font-serif text-lg text-white mb-2">{question}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{reponse}</p>
            </div>
          ))}
          <p className="text-xs text-neutral-500 mt-10 leading-relaxed text-center">
            Secteurs desservis : {zone.communes.join(", ")}.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-10 py-16 bg-noir-soft border-t border-gold/10">
        <div className="text-center mb-8">
          <W.SectionLabel>Autres zones</W.SectionLabel>
        </div>
        <ZoneLinks ids={voisines} onNav={onNav} />
      </section>

      <CtaBanner onNav={onNav} />
    </main>
  );
}
