// LOKYNVØID† uploads are left out. Take one recent upload per artist before taking a second, newest artists first.
function identity(video) {
  const clean = value => String(value || "").toLowerCase().replace(/ø/g, "o").replace(/[^a-z0-9]/g, "");
  const key = clean(video.artistKey || video.artist);
  if (clean(video.handle) === "lokynvoi" || key === "jara" || key === "jaranox") {
    const title = clean(video.title);
    const jara = title.indexOf("jaranox");
    const lokyn = title.indexOf("lokynvoid");
    if (lokyn >= 0 && (jara < 0 || lokyn < jara)) return ["lokynvoid", "LOKYNVØID†"];
    return ["jara", "Jara_nox"];
  }
  return [key || clean(video.handle) || "other", video.artist];
}

export function mixVideos(live, backups, limit = 6) {
  const unique = new Map();
  for (const video of [...live, ...backups]) {
    const id = /^https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})$/.exec(video.url)?.[1];
    if (!id || unique.has(id)) continue;
    const [key, artist] = identity(video);
    if (key === "lokynvoid") continue; // LOKYNVØID† is not shown on the site.
    unique.set(id, { ...video, artist, key });
  }
  const groups = new Map();
  const stamp = video => Date.parse(video.published || "") || 0;
  for (const video of [...unique.values()].sort((a, b) => stamp(b) - stamp(a))) {
    if (!groups.has(video.key)) groups.set(video.key, []);
    groups.get(video.key).push(video);
  }
  const result = [];
  while (result.length < limit) {
    const before = result.length;
    for (const group of groups.values()) {
      if (group.length) result.push(group.shift());
      if (result.length >= limit) break;
    }
    if (before === result.length) break;
  }
  return result;
}
