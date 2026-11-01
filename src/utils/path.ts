export const normalizeHome = (path: string, home: string): string => {
  const h = home.replace(/\/+$/, "");
  return path === h || path.startsWith(`${h}/`)
    ? `~${path.slice(h.length)}`
    : path;
};
