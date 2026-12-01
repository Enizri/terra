/** Public-folder URL. `/` in local dev, `/terra` when the site is published on GitHub Pages. */
export function publicPath(path: string): string {
  const raw =
    typeof import.meta.env === "undefined" || import.meta.env == null
      ? "/"
      : import.meta.env.BASE_URL || "/";
  const base = raw.replace(/\/$/, "");
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${base}${suffix}`;
}
