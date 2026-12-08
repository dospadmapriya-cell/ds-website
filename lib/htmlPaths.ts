export const BASE_PATH = '/ds-website';

export function prefixHtmlPaths(html: string): string {
  return html
    .replace(/src="\/(?!ds-website\/)/g, `src="${BASE_PATH}/`)
    .replace(/href="\/(?!ds-website(?:\/|"|$)|#)/g, `href="${BASE_PATH}/`);
}

export function imagePath(filename: string): string {
  return `${BASE_PATH}/images/${filename}`;
}
