// Keep invalid environment values out of build logs and public metadata.
export function siteOrigin(value) {
  if (!value) return undefined;
  const url = URL.parse(value);
  if (!url || url.protocol !== "https:" || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw Error("SITE_URL must be a public HTTPS origin without credentials, path, query or fragment");
  }
  return url.origin;
}

export function sitemapPaths(publishedProjects) {
  return [
    "/", "/projects", "/experience", "/about", "/contact",
    ...publishedProjects.filter(({ preview }) => !preview).map(({ slug }) => `/projects/${slug}`),
  ];
}
