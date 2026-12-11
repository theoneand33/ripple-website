// Points the Download buttons at the file for the visitor's system in the newest GitHub release.
// The buttons start on the releases page, so no-JS readers, phones and a failed fetch still land
// somewhere with every download.
import { latestRelease, type Release } from "./release";

export const ALL_DOWNLOADS_URL = "https://github.com/theoneand33/Ripple/releases/latest";

export type Platform = "windows" | "mac" | "linux";

type Link = { label: string; url: string };
export type Download = { platform: Platform; version: string; url: string; others: Link[] };

export const PLATFORM_NAMES: Record<Platform, string> = { windows: "Windows", mac: "Mac", linux: "Linux" };

// Phones, tablets and Chromebooks get the releases page: Android reports Linux and iPads report a Mac.
export function detectPlatform(): Platform | null {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|Mobile|CrOS/i.test(ua)) return null;
  if (/Windows/.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/.test(ua)) return navigator.maxTouchPoints > 1 ? null : "mac";
  if (/Linux|X11/.test(ua)) return "linux";
  return null;
}

function asset(release: Release, pattern: RegExp) {
  return release.assets.find((a) => pattern.test(a.name))?.browser_download_url;
}

// Release files are named Ripple-<System>-v<version>.<ext>, so match on the system and extension.
// Macs default to Apple Silicon (a browser can't tell the chip apart), with Intel offered beside it.
function pick(release: Release, platform: Platform): Download | null {
  const version = release.tag_name.replace(/^v/, "");
  const all = { label: "Other systems", url: ALL_DOWNLOADS_URL };
  if (platform === "windows") {
    // From 0.12.0 releases carry the installer (Ripple-Windows-Setup-v<version>.exe); older ones
    // only the zip. The installer leads when it's there, with the zip offered beside it.
    const setup = asset(release, /Windows-Setup.*\.exe$/i) ?? asset(release, /Windows.*\.exe$/i);
    const zip = asset(release, /Windows.*\.zip$/i);
    if (setup) return { platform, version, url: setup, others: [...(zip ? [{ label: "Portable zip", url: zip }] : []), all] };
    return zip ? { platform, version, url: zip, others: [all] } : null;
  }
  if (platform === "mac") {
    const url = asset(release, /macOS-arm64.*\.dmg$/i);
    const intel = asset(release, /macOS-x64.*\.dmg$/i);
    if (!url) return null;
    return { platform, version, url, others: [...(intel ? [{ label: "Intel Mac", url: intel }] : []), all] };
  }
  const url = asset(release, /Linux.*\.AppImage$/i);
  const tarball = asset(release, /Linux.*\.tar\.gz$/i);
  if (!url) return null;
  return { platform, version, url, others: [...(tarball ? [{ label: "Tarball", url: tarball }] : []), all] };
}

let download: Promise<Download | null> | undefined;

// One lookup shared by every button on the page.
export function downloadForVisitor() {
  download ??= (async () => {
    const platform = detectPlatform();
    if (!platform) return null;
    return pick(await latestRelease(), platform);
  })();
  return download;
}

// The small line under the hero and closing buttons: the other files for this system, then the
// releases page. index.html ships it as a plain link to the releases page.
export async function showDownloadAlternatives() {
  const found = await downloadForVisitor();
  if (!found) return;
  for (const line of document.querySelectorAll<HTMLElement>("[data-download-others]")) {
    line.replaceChildren();
    found.others.forEach((link, i) => {
      if (i > 0) line.append(" · ");
      const a = document.createElement("a");
      a.href = link.url;
      a.textContent = link.label;
      line.append(a);
    });
  }
}
