import fs from 'node:fs';
import path from 'node:path';

/**
 * Pairs theme images by filename: "<name>-light-<rest>_png.png" is the light version of "<name>-<rest>.png".
 * Returns the dark image's public path when that file exists, otherwise null.
 */
export function getDarkImageSrc(lightSrc: string): string | null {
  const file = path.posix.basename(lightSrc);
  if (!file.includes('-light-')) return null;
  const darkFile = file.replace('-light-', '-').replace(/_(png|jpe?g|webp)(\.\w+)$/i, '$2');
  const darkSrc = `${path.posix.dirname(lightSrc)}/${darkFile}`;
  return fs.existsSync(path.join(process.cwd(), 'public', darkSrc)) ? darkSrc : null;
}
