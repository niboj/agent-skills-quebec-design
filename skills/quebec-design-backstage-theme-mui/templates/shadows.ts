const shadowNone = "none";
const shadowSm = "0 1px 2px rgba(10, 31, 68, 0.12)";
const shadowMd = "0 4px 12px rgba(10, 31, 68, 0.12)";
const shadowLg = "0 10px 24px rgba(10, 31, 68, 0.16)";

export const shadowTokens = {
  none: shadowNone,
  sm: shadowSm,
  md: shadowMd,
  lg: shadowLg,
} as const;

export function buildMuiShadows(): string[] {
  return [
    shadowNone,
    shadowSm,
    shadowSm,
    shadowSm,
    shadowMd,
    shadowMd,
    shadowMd,
    shadowMd,
    shadowMd,
    shadowMd,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
    shadowLg,
  ];
}
