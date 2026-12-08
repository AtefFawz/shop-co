/**
 * Custom `next/image` loader (wired up in next.config.ts).
 *
 * Product images are hosted on Cloudinary, which can resize and re-encode on the
 * fly, so we let it do that instead of Next's server-side optimizer. The loader
 * receives the width Next picked from `sizes`, so phones download phone-sized
 * images instead of the original upload. Anything that is not a Cloudinary URL
 * (bundled assets, data/blob URLs, other hosts) is returned untouched.
 */
const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:f_auto,q_auto\/)?/;

export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  const match = CLOUDINARY_UPLOAD.exec(src);
  if (!match) return src;

  const q = quality ? `q_${quality}` : "q_auto";
  return src.replace(CLOUDINARY_UPLOAD, `${match[1]}f_auto,${q},c_limit,w_${width}/`);
}
