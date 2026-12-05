import { T } from '../data/content.js';

export default function Footer({ lang }) {
  return (
    <footer><div className="w">
      <span className="sm">© 2026 Alba Motas Ventura</span><span className="sm">{T[lang].role}</span>
    </div></footer>
  );
}
