export const withBase = (path: string): string => {
  const base = `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/`;
  if (!path || path === "/") return base;
  const clean = path.replace(/^\/+/, "");
  // GitHub Pages redirects /about to /about/, so link pages with the slash. Files keep their name.
  const isPage = /^[^?#]*$/.test(clean) && !/\.[^/]+$/.test(clean) && !clean.endsWith("/");
  return `${base}${clean}${isPage ? "/" : ""}`;
};

export const hrefFor = (value: string): string => {
  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:") ||
    value.startsWith("#") ||
    value.startsWith("[")
  ) {
    return value;
  }
  return withBase(value);
};
