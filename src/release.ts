// Keeps the "Ripple x is out" pill and the closing version line on the newest GitHub release.
// index.html carries the release current at the last edit, so no-JS readers and a failed fetch
// still see a real version; this only replaces it when GitHub reports a newer one.
const LATEST_RELEASE_API = "https://api.github.com/repos/theoneand33/Ripple/releases/latest";

type Asset = { name: string; browser_download_url: string };
export type Release = { tag_name: string; html_url: string; published_at: string; assets: Asset[] };

let latest: Promise<Release> | undefined;

// One request for the page: the version line and the Download buttons both read it.
export function latestRelease() {
  latest ??= fetch(LATEST_RELEASE_API, { headers: { Accept: "application/vnd.github+json" } }).then((res) => {
    if (!res.ok) throw new Error(`GitHub releases API answered ${res.status}`);
    return res.json() as Promise<Release>;
  });
  return latest;
}

export async function showLatestRelease() {
  const release = await latestRelease();

  const version = release.tag_name.replace(/^v/, "");
  const published = new Date(release.published_at);
  const date = published.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  for (const el of document.querySelectorAll<HTMLElement>("[data-release-version]")) el.textContent = version;
  for (const el of document.querySelectorAll<HTMLAnchorElement>("a[data-release-link]")) el.href = release.html_url;
  for (const el of document.querySelectorAll<HTMLTimeElement>("time[data-release-date]")) {
    el.dateTime = release.published_at.slice(0, 10);
    el.textContent = date;
  }
}
