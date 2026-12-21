import { BASE_PATH, sitePath } from './site';

export { BASE_PATH };

const escapedBase = BASE_PATH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Root-relative src/href that are not protocol-relative ("//"), not "/#hash"
// and not already prefixed with the base path.
const rootRelative = BASE_PATH
  ? new RegExp(`(src|href)="\\/(?!\\/|#|${escapedBase.slice(1)}(?:\\/|"|$))`, 'g')
  : null;

export function prefixHtmlPaths(html: string): string {
  return rootRelative ? html.replace(rootRelative, `$1="${BASE_PATH}/`) : html;
}

export function imagePath(filename: string): string {
  return sitePath(`/images/${filename}`);
}
