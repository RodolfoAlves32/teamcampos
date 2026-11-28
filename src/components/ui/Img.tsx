import type { Photo } from "../../data/content";
import { asset } from "../../lib/asset";

interface ImgProps {
  photo: Photo;
  sizes?: string;
  eager?: boolean;
  className?: string;
  alt?: string;
}

/** Imagem responsiva (WebP com srcset) com dimensões fixas para evitar layout shift. */
export default function Img({ photo, sizes = "100vw", eager = false, className, alt }: ImgProps) {
  const srcSet = photo.widths.map((w) => `${asset(`img/${photo.name}-${w}.webp`)} ${w}w`).join(", ");
  const largest = photo.widths[photo.widths.length - 1];
  return (
    <img
      src={asset(`img/${photo.name}-${largest}.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={alt ?? photo.alt}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      fetchPriority={eager ? "high" : "auto"}
      className={className}
      draggable={false}
    />
  );
}
