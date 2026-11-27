// GitHub Pages serves this project at https://junirojr.github.io/portfolio
export const basePath = "/portfolio";

// next/link and next/image do not prefix plain public paths, so do it here.
export function withBasePath(publicPath: string) {
  return `${basePath}${publicPath}`;
}
