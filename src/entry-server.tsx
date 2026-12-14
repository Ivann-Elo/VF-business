import { renderToString } from "react-dom/server";
import App from "./App";

export { ZONES } from "./zones";
export { ROUTES, NOT_FOUND, SITE_URL } from "./routes";
export const render = (path: string) => renderToString(<App initialPath={path} />);
