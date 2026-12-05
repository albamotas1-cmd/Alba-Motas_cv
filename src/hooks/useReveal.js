import { useEffect } from 'react';

// Animación de entrada (.rv -> .in) con IntersectionObserver.
export default function useReveal(lang) {
  useEffect(() => {
    const els = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  // Al cambiar de idioma, todo lo ya renderizado se muestra directamente
  useEffect(() => {
    document.querySelectorAll('.rv').forEach((e) => e.classList.add('in'));
  }, [lang]);
}
