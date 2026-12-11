import { useEffect, useState } from "react";

import { GlassButton, type GlassButtonSize } from "@/components/liquid-glass";
import { downloadForVisitor, PLATFORM_NAMES, type Download } from "./download";

// One source for the page's two actions, so the label and target read the same everywhere.
export const DOWNLOAD_URL = "https://github.com/theoneand33/Ripple/releases/latest";
export const SOURCE_URL = "https://github.com/theoneand33/Ripple";
export const PLUGINS_URL = "https://github.com/theoneand33/Ripple/blob/main/PLUGINS.md";

// Starts on the releases page, then points at the file for the visitor's system once the newest
// release is known. The large buttons name the system; the nav's stays short.
export function DownloadButton({ size }: { size: GlassButtonSize }) {
  const [download, setDownload] = useState<Download | null>(null);
  useEffect(() => {
    downloadForVisitor().then(setDownload, (err) => console.warn("Download lookup failed:", err));
  }, []);
  const label = download && size !== "md" ? `Download for ${PLATFORM_NAMES[download.platform]}` : "Download Ripple";
  return (
    <GlassButton asChild material="tinted" size={size} className="bg-[#1a4be0] text-white">
      <a className="btn btn--primary" href={download?.url ?? DOWNLOAD_URL}>{label}</a>
    </GlassButton>
  );
}

export function PluginApiButton() {
  return (
    <GlassButton asChild material="tinted" size="lg" className="bg-white text-neutral-900 border border-black/10">
      <a className="btn btn--secondary" href={PLUGINS_URL}>Read the plugin API</a>
    </GlassButton>
  );
}

export function CodeButton() {
  return (
    <GlassButton asChild material="tinted" size="lg" className="bg-white text-neutral-900 border border-black/10">
      <a className="btn btn--secondary" href={SOURCE_URL}>See the code</a>
    </GlassButton>
  );
}
