import { useEffect, useState } from "react";
import { PageLink } from "./components/PageLink";
import { NotFoundPage } from "./pages/NotFoundPage";
import { NOT_FOUND, ROUTES, SITE_URL, pageOf, pathOf } from "./routes";
import { Toaster } from "sonner";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { VehiculePage } from "./pages/VehiculePage";
import { DevisPage } from "./pages/DevisPage";
import { AboutPage } from "./pages/AboutPage";
import { MentionsLegalesPage } from "./pages/MentionsLegalesPage";
import { ConfidentialitePage } from "./pages/ConfidentialitePage";
import { CGVPage } from "./pages/CGVPage";
import { CookieBanner } from "./components/layout/CookieBanner";
import { ZonePage } from "./pages/ZonePage";
import { isZone } from "./zones";
import type { Page } from "./types";

export default function App({ initialPath }: { initialPath: string }) {
  const [page, setPage] = useState<Page>(() => pageOf(initialPath));

  useEffect(() => {
    const onPopState = () => setPage(pageOf(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const meta = page === "not-found" ? NOT_FOUND : ROUTES[page];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + pathOf(page));
  }, [page]);

  const handleNav = (p: Page) => {
    if (pathOf(p) !== window.location.pathname) window.history.pushState(null, "", pathOf(p));
    setPage(p);
    window.scrollTo({ top: 0 });
  };

  const renderPage = () => {
    if (isZone(page)) return <ZonePage key={page} id={page} onNav={handleNav} />;
    switch (page) {
      case "home":              return <HomePage onNav={handleNav} />;
      case "services":          return <ServicesPage onNav={handleNav} />;
      case "vehicule":          return <VehiculePage onNav={handleNav} />;
      case "devis":             return <DevisPage onNav={handleNav} />;
      case "about":             return <AboutPage onNav={handleNav} />;
      case "mentions-legales":  return <MentionsLegalesPage />;
      case "confidentialite":   return <ConfidentialitePage />;
      case "cgv":               return <CGVPage />;
      case "not-found":         return <NotFoundPage onNav={handleNav} />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-noir flex flex-col">
      <Toaster theme="dark" position="top-center" richColors />
      <Header current={page} onNav={handleNav} />
      {renderPage()}
      <Footer onNav={handleNav} />
      <CookieBanner onNav={handleNav} />

      {page !== "devis" && (
        <div className="md:hidden sticky bottom-0 left-0 right-0 z-10">
          <PageLink
            to="devis"
            onNav={handleNav}
            className="block text-center w-full gold-gradient text-noir py-4 text-xs uppercase tracking-[0.2em] border-t border-gold"
          >
            Demander un devis
          </PageLink>
        </div>
      )}
    </div>
  );
}
