export function sitemapEntries(records, prefix = "/") {
  return records.map(({ slug, updatedAt }) => ({
    path: prefix + encodeURIComponent(slug),
    updatedAt,
  }));
}

export function sitemapXml(entries, origin) {
  const urls = entries.map(({ path, updatedAt }) => {
    const loc = new URL(path, origin).href.replaceAll("&", "&amp;");
    const modified = updatedAt ? "<lastmod>" + updatedAt.toISOString() + "</lastmod>" : "";
    return "<url><loc>" + loc + "</loc>" + modified + "</url>";
  });
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.join("") + "</urlset>";
}
