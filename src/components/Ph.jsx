export default function Ph({ src, label, alt }) {
  return src ? <img src={src} alt={alt || ''} /> : <div className="ph"><i>{label}</i></div>;
}
