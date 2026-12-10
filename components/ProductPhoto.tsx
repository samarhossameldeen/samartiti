import Image from 'next/image';

type Props = {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
};

/**
 * Renders a product photo only when there is one. With no photo we show a plain
 * tile - never a stand-in image, since every photo on the store must be the
 * owner's own photo of that piece.
 */
export default function ProductPhoto({ src, alt, className = '', sizes, fill, width, height, priority }: Props) {
  // Photos the owner uploads are served as they are: the image optimiser in this
  // build rejects files that arrive after the build, and her photos stay sharpest
  // untouched anyway.
  const direct = typeof src === 'string' && src.startsWith('/uploads/');
  if (!src) {
    return (
      <div
        className={`${fill ? 'absolute inset-0' : ''} flex items-center justify-center bg-ink-soft ${className}`}
        role="img"
        aria-label={`${alt} - photo coming soon`}
      >
        <span className="font-display text-[0.6rem] tracking-[0.35em] text-gold/35">SAMARTITI</span>
      </div>
    );
  }

  if (fill) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized={direct} className={className} />;
  }

  return <Image src={src} alt={alt} width={width ?? 80} height={height ?? 80} unoptimized={direct} className={className} />;
}
