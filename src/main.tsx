import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";

import "./index.css";
import "./page.css";
import { DownloadButton, CodeButton, PluginApiButton } from "./actions";
import { ModeTabs } from "./mode-tabs";
import { showLatestRelease } from "./release";
import { showDownloadAlternatives } from "./download";

// The page is static HTML (index.html) so the kit's scripts, the checker and no-JS readers see every
// word. React mounts only the Liquid Glass controls into their slots. flushSync renders them before
// the kit's module scripts (later in the document) run, so system.js and motion.js find them.
const islands: Record<string, () => ReactNode> = {
  "nav-action": () => <DownloadButton size="md" />,
  "hero-actions": () => (
    <>
      <DownloadButton size="lg" />
      <CodeButton />
    </>
  ),
  "modes-tabs": () => <ModeTabs />,
  "plugins-action": () => <PluginApiButton />,
  "close-action": () => <DownloadButton size="lg" />,
};

for (const slot of document.querySelectorAll<HTMLElement>("[data-island]")) {
  const render = islands[slot.dataset.island ?? ""];
  if (!render) throw new Error(`No island named "${slot.dataset.island}"`);
  flushSync(() => createRoot(slot).render(render()));
}

// Offline or rate-limited: the version index.html ships with stays, so log and move on.
showLatestRelease().catch((err) => console.warn("Latest release check failed:", err));
showDownloadAlternatives().catch((err) => console.warn("Download lookup failed:", err));
