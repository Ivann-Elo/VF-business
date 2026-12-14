import { PageLink } from "./PageLink";
import { ZONES, type ZoneId } from "../zones";
import type { Page } from "../types";

export function ZoneLinks({ ids, onNav }: { ids: ZoneId[]; onNav: (p: Page) => void }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
      {ids.map((id) => (
        <PageLink key={id} to={id} onNav={onNav} className="px-4 py-1.5 border border-gold/40 hover:border-gold bg-noir-card text-xs text-gold tracking-wider uppercase transition-colors">
          {ZONES[id].name}
        </PageLink>
      ))}
    </div>
  );
}
