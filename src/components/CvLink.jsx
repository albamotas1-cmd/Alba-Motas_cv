import { CONFIG } from '../data/content.js';

export default function CvLink({ className, label, onSoon }) {
  return (
    <a
      className={className}
      data-cv
      href={CONFIG.cv || '#'}
      download={CONFIG.cv ? true : undefined}
      onClick={(e) => { if (!CONFIG.cv) { e.preventDefault(); onSoon(); } }}
    >
      {label} <span aria-hidden="true">↓</span>
    </a>
  );
}
