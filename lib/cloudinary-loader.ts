/**
 * next/image loader for Cloudinary URLs. Source URLs keep any creative transformation
 * (crop, background removal); the delivery transformation (format, quality, width) is
 * chained after it, just before the version segment.
 */
export default function cloudinaryLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  const delivery = `f_auto,q_${quality ?? "auto"},c_limit,w_${width}`;
  return src.replace(/\/(v\d+\/)/, `/${delivery}/$1`);
}
