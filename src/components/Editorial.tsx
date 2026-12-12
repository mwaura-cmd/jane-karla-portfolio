import { useEffect, useState, type ReactNode } from 'react';
import { LazyMotion, domAnimation, m } from 'motion/react';
import { Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router';
import { photoUrls, type PhotoAsset } from '../data/portfolioData';

export function Title({ lines, as: Heading = 'h2', className = '' }: {
  lines: readonly string[]; as?: 'h1' | 'h2'; className?: string;
}) {
  return (
    <Heading className={`display-title ${className}`}>
      {lines.length === 2 ? <>{lines[0]} <em>{lines[1]}</em></> : lines.join(' ')}
    </Heading>
  );
}

export function Action({ to, children, variant = 'outline' }: {
  to: string; children: ReactNode; variant?: 'outline' | 'filled' | 'text';
}) {
  return <Link to={to} className={`action action--${variant}`}>{children}</Link>;
}

export function Photo({ photo, sizes, eager = false, priority = false }: {
  photo: PhotoAsset; sizes?: string; eager?: boolean; priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (!photo.src || failed) {
    return (
      <span className="photo-fallback" role={photo.alt ? 'img' : undefined} aria-label={photo.alt ? `Photograph unavailable. ${photo.alt}` : undefined}>
        <ImageIcon aria-hidden="true" size={22} strokeWidth={1} />
        <span>Photograph unavailable</span>
      </span>
    );
  }

  const { src, srcSet } = photoUrls(photo, import.meta.env.BASE_URL);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={photo.width}
      height={photo.height}
      style={{ objectPosition: photo.objectPosition }}
      className="editorial-photo"
      alt={photo.alt}
      loading={eager || priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'auto' : 'async'}
      onError={() => setFailed(true)}
    />
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={className}
        initial={false}
        whileInView={{ transform: ['translateY(10px)', 'translateY(0px)'] }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
