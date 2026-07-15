import type { IllustrationVariant } from "@/lib/types/article";
import { cn } from "@/lib/utils";

interface GeometricIllustrationProps {
  variant: IllustrationVariant;
  className?: string;
}

/**
 * Ilustração SVG geométrica gerada por código (sem depender de banco de
 * imagens), parametrizada por `variant`. Usa gradiente dourado/azul
 * consistente com o design system — compartilhada entre artigos do Centro
 * de Aprendizado e notícias, evitando duplicação da lógica de renderização.
 */
export function GeometricIllustration({ variant, className }: GeometricIllustrationProps) {
  const gradientId = `illustration-gradient-${variant}`;

  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-surface", className)}>
      <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5b8def" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="#161616" />
        <IllustrationShape variant={variant} gradientId={gradientId} />
      </svg>
    </div>
  );
}

function IllustrationShape({ variant, gradientId }: { variant: IllustrationVariant; gradientId: string }) {
  switch (variant) {
    case "waves":
      return (
        <g fill="none" stroke={`url(#${gradientId})`} strokeWidth="3">
          <path d="M -20 120 Q 60 80 140 120 T 340 120" />
          <path d="M -20 150 Q 60 110 140 150 T 340 150" opacity="0.6" />
          <path d="M -20 90 Q 60 50 140 90 T 340 90" opacity="0.4" />
        </g>
      );
    case "orbit":
      return (
        <g>
          <circle cx="160" cy="100" r="10" fill="#d4af37" />
          <circle cx="160" cy="100" r="45" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2" />
          <circle cx="160" cy="100" r="75" fill="none" stroke={`url(#${gradientId})`} strokeWidth="2" opacity="0.7" />
          <circle cx="205" cy="100" r="6" fill="#5b8def" />
          <circle cx="160" cy="25" r="4" fill="#f4e5b0" />
        </g>
      );
    case "peaks":
      return (
        <g>
          <polygon points="0,180 60,80 100,140 150,50 200,130 250,90 320,180" fill={`url(#${gradientId})`} opacity="0.5" />
          <polyline
            points="0,180 60,80 100,140 150,50 200,130 250,90 320,180"
            fill="none"
            stroke="#d4af37"
            strokeWidth="3"
          />
        </g>
      );
    case "grid":
      return (
        <g stroke={`url(#${gradientId})`} strokeWidth="1.5">
          {Array.from({ length: 7 }, (_, i) => (
            <line key={`v-${i}`} x1={i * 48} y1="0" x2={i * 48} y2="200" />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 44} x2="320" y2={i * 44} />
          ))}
          <circle cx="160" cy="100" r="8" fill="#d4af37" />
        </g>
      );
    case "coins":
      return (
        <g>
          <circle cx="120" cy="120" r="38" fill="none" stroke="#d4af37" strokeWidth="4" />
          <circle cx="120" cy="120" r="24" fill="none" stroke="#d4af37" strokeWidth="2" opacity="0.6" />
          <circle cx="195" cy="85" r="28" fill="none" stroke={`url(#${gradientId})`} strokeWidth="4" />
          <circle cx="195" cy="85" r="16" fill="none" stroke="#5b8def" strokeWidth="2" opacity="0.6" />
          <circle cx="220" cy="145" r="18" fill="none" stroke="#f4e5b0" strokeWidth="3" opacity="0.8" />
        </g>
      );
    case "shield":
      return (
        <g>
          <path
            d="M160 30 L215 55 L215 110 C215 145 190 165 160 175 C130 165 105 145 105 110 L105 55 Z"
            fill={`url(#${gradientId})`}
            stroke="#d4af37"
            strokeWidth="2.5"
          />
          <path d="M138 100 L155 118 L188 78" fill="none" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    default:
      return null;
  }
}
