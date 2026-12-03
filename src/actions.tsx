import { GlassButton, type GlassButtonSize } from "@/components/liquid-glass";

// One source for the page's two actions, so the label and target read the same everywhere.
export const DOWNLOAD_URL = "https://github.com/theoneand33/Ripple/releases/latest";
export const SOURCE_URL = "https://github.com/theoneand33/Ripple";
export const PLUGINS_URL = "https://github.com/theoneand33/Ripple/blob/main/PLUGINS.md";

export function DownloadButton({ size }: { size: GlassButtonSize }) {
  return (
    <GlassButton asChild material="tinted" size={size} className="bg-[#1a4be0] text-white">
      <a className="btn btn--primary" href={DOWNLOAD_URL}>Download Ripple</a>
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
