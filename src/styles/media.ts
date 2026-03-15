import { css } from "styled-components";

// ============================================================
// BREAKPOINTS
// Valores numéricos en píxeles para cada punto de quiebre.
// ============================================================
export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

type Breakpoint = keyof typeof breakpoints;

// ============================================================
// HELPER media
// Genera un media query @media (min-width: Npx) { ... }
// Uso: ${media.md`color: red;`}
// ============================================================
export const media = (Object.keys(breakpoints) as Breakpoint[]).reduce(
  (acc, key) => {
    acc[key] = (...args: Parameters<typeof css>) => css`
      @media (min-width: ${breakpoints[key]}px) {
        ${css(...args)}
      }
    `;
    return acc;
  },
  {} as Record<
    Breakpoint,
    (...args: Parameters<typeof css>) => ReturnType<typeof css>
  >,
);
