import { useEffect, useState } from "react";

import { GlassTabs } from "@/components/liquid-glass";

const modes = [
  { value: "quick", label: "Quick" },
  { value: "large", label: "Large" },
  { value: "notch", label: "Notch" },
] as const;

type Mode = (typeof modes)[number]["value"];

// The tab's text and screen are static markup in index.html (#mode-panel-*, #mode-screen-*);
// the glass control only chooses which pair is shown.
export function ModeTabs() {
  const [mode, setMode] = useState<Mode>("quick");

  useEffect(() => {
    for (const { value } of modes) {
      for (const id of [`mode-panel-${value}`, `mode-screen-${value}`]) {
        const el = document.getElementById(id);
        if (!el) throw new Error(`Missing #${id}`);
        el.hidden = value !== mode;
      }
    }
  }, [mode]);

  return (
    <GlassTabs
      aria-label="Island size"
      options={modes}
      value={mode}
      onValueChange={setMode}
      size="lg"
      className="mode-tabs"
    />
  );
}
