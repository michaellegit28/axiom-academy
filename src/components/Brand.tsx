import { Link } from 'react-router-dom';

interface BrandProps {
  compact?: boolean;
}

/** The Gen 300+ wordmark. The mark is a stylised "3" + plus, drawn in SVG so it scales crisply. */
export function Brand({ compact = false }: BrandProps) {
  return (
    <Link to="/" className="brand" aria-label="Gen 300+ home">
      <svg className="brand__mark" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="9" className="brand__tile" />
        <path d="M9.5 11.5h8.5a3 3 0 0 1 0 6h-6a3 3 0 0 0 0 6h6.5" fill="none" strokeWidth="2.6" strokeLinecap="round" className="brand__glyph" />
        <path d="M24 9.5v7M20.5 13h7" strokeWidth="2.2" strokeLinecap="round" className="brand__plus" />
      </svg>
      <span className="brand__text">
        Gen <span className="brand__accent">300+</span>
        {!compact && <span className="brand__tag">JAMB practice</span>}
      </span>
    </Link>
  );
}
