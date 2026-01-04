function withBaseUrl(path) {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  return `${process.env.BASE_URL}/${path}`;
}

module.exports = { withBaseUrl };
