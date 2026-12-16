import { useEffect, useRef } from 'react';

export const media = (n) => `/landing/media/${n}`;
export const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Real event footage: a muted loop that only plays while on screen, never with reduced motion.
export default function Clip({ name, className = '', paused = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    v.muted = true;
    if (reducedMotion() || paused) { v.pause(); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => io.disconnect();
  }, [name, paused]);
  return <video ref={ref} key={name} className={className} src={media(`${name}.mp4`)} poster={media(`${name}.jpg`)} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" />;
}
