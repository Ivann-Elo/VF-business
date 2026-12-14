import { PageLink } from "../components/PageLink";
import { SecondaryHero } from "../components/layout/SecondaryHero";
import type { Page } from "../types";

export function NotFoundPage({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <main className="bg-noir">
      <SecondaryHero title="Page introuvable" subtitle="Cette page n'existe pas ou a été déplacée." />
      <div className="text-center py-16">
        <PageLink to="home" onNav={onNav} className="btn-gold inline-block px-8 py-4 text-xs uppercase">
          Retour à l'accueil
        </PageLink>
      </div>
    </main>
  );
}
