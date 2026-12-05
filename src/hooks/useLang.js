import { useEffect, useState } from 'react';
import { T } from '../data/content.js';

function initial() {
  let l = 'ca';
  try { l = localStorage.getItem('lang') || 'ca'; } catch (e) {}
  return T[l] ? l : 'ca';
}

export default function useLang() {
  const [lang, setLang] = useState(initial);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `Alba Motas Ventura — ${T[lang].role}`;
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }, [lang]);
  return [lang, setLang];
}
