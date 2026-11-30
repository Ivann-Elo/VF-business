import { CONSENT_KEY, deleteAnalyticsCookies, loadGtm } from "./consent";

  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(<App />);
  

// Sans consentement, on efface aussi les cookies que GA aurait réécrits pendant le rechargement.
if (localStorage.getItem(CONSENT_KEY) === "accepted") loadGtm();
else deleteAnalyticsCookies();
