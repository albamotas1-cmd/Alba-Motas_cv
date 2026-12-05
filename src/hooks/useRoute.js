import { useCallback, useEffect, useState } from 'react';
import { PROJECTS } from '../data/content.js';

const read = () => {
  const h = location.hash.slice(1);
  return PROJECTS.some((p) => p.id === h) ? h : null;
};

// Ruta por hash: #vincobiosis, #milan, #websays abren el proyecto; cualquier otro hash lo cierra.
export default function useRoute() {
  const [id, setId] = useState(read);
  useEffect(() => {
    const on = () => setId(read());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  const close = useCallback(() => {
    history.replaceState(null, '', location.pathname + location.search);
    setId(null);
  }, []);
  return [id, close];
}
