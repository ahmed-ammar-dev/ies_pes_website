import variants from '../data/imageVariants.json';

type VariantMap = Record<string, { w: number; v: number[] }>;
const MAP = variants as VariantMap;

const variantPath = (src: string, w: number) => src.replace(/\.webp$/, `.w${w}.webp`);

export function srcSet(src: string): string | undefined {
  const e = MAP[src];
  if (!e) return undefined;
  return [...e.v.map((w) => `${encodeURI(variantPath(src, w))} ${w}w`), `${encodeURI(src)} ${e.w}w`].join(', ');
}

export function sized(src: string, minWidth: number): string {
  const e = MAP[src];
  if (!e) return src;
  const w = e.v.find((v) => v >= minWidth);
  return w ? variantPath(src, w) : src;
}
