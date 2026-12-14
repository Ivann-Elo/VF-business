import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { pathOf } from "../routes";
import type { Page } from "../types";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: Page;
  onNav: (p: Page) => void;
};

// Un vrai lien (suivi par Google, ouvrable dans un nouvel onglet) sans rechargement de page.
export function PageLink({ to, onNav, onClick, ...rest }: Props) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onClick?.(e);
    onNav(to);
  };
  return <a href={pathOf(to)} onClick={handleClick} {...rest} />;
}
