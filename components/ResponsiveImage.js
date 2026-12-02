import { imageManifest } from '../lib/image-manifest';

export default function ResponsiveImage({ src, alt, sizes, className = '', priority = false }) {
  const image = imageManifest[src];
  if (!image) throw new Error(`Missing responsive image manifest entry: ${src}`);

  return (
    <picture>
      <source type="image/avif" srcSet={image.avifSrcSet} sizes={sizes} />
      <img
        className={`image-fill ${className}`}
        src={image.fallback}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
