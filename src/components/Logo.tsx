import type { FC } from "react";

export type LogoVariant = "full" | "symbol";

export interface LogoProps {
  className?: string;
  variant?: LogoVariant;
}

/**
 * Componente vectorial de Mosto que conserva la proporción de la rama con frutos
 * de vid y el trazo caligráfico continuo del logotipo original.
 */
export const Logo: FC<LogoProps> = ({
  className = "h-10 w-auto",
  variant = "full",
}) => {
  const isSymbolOnly = variant === "symbol";
  const viewBox = isSymbolOnly ? "24 8 88 92" : "24 8 228 112";

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={isSymbolOnly ? "Isotipo de Mosto" : "Logotipo de Mosto"}
      className={className}
    >
      {/* Isotipo: rama inclinada con frutos en espiral y brote */}
      <g
        transform="rotate(-22 68 54)"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M68 16C65 34 62 56 60 88" />
        {/* Fruto superior izquierdo */}
        <path d="M64 33C56 30 48 35 48 43C48 50 56 54 63 50C67 47 66 40 61 39C57 38 54 41 55 44" />
        {/* Brote superior derecho */}
        <path d="M66 31C72 24 82 25 84 32C85 38 78 42 73 39" />
        {/* Fruto inferior derecho */}
        <path d="M63 56C72 54 80 59 79 67C78 74 69 77 63 72C59 69 61 62 66 62C70 62 72 65 70 68" />
        {/* Brotes inferiores */}
        <path d="M61 66C53 68 47 75 50 82C53 87 60 85 62 79" />
      </g>

      {/* Wordmark caligráfico continuo "Mosto" */}
      {!isSymbolOnly && (
        <g
          transform="translate(86 58) rotate(-26)"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* M */}
          <path d="M6 48C4 34 6 22 11 22C15 22 17 31 18 39C20 29 23 22 27 22C31 22 32 33 34 43" />
          {/* o */}
          <path d="M34 43C34 36 39 32 44 33C48 34 50 39 47 43C44 47 37 47 34 43Z" />
          {/* s */}
          <path d="M51 39C55 36 58 33 56 31C54 29 50 32 52 36C54 40 59 42 56 46C54 49 49 48 48 45" />
          {/* t */}
          <path d="M66 19L63 45C62 49 66 51 70 48" />
          <path d="M58 29L74 27" />
          {/* o */}
          <path d="M76 42C76 35 81 31 86 32C90 33 92 38 89 42C86 46 79 46 76 42Z" />
        </g>
      )}
    </svg>
  );
};
