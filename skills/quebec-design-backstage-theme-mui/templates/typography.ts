import type { TypographyOptions } from "@mui/material/styles/createTypography";

export const typographyTokens = {
  fontFamily: ['"Noto Sans"', '"Segoe UI"', "Arial", "sans-serif"].join(", "),
  fontWeightRegular: 400,
  fontWeightMedium: 600,
  fontWeightBold: 700,
};

export const typography: TypographyOptions = {
  fontFamily: typographyTokens.fontFamily,
  h1: {
    fontSize: "2rem",
    lineHeight: 1.2,
    fontWeight: typographyTokens.fontWeightBold,
  },
  h2: {
    fontSize: "1.625rem",
    lineHeight: 1.25,
    fontWeight: typographyTokens.fontWeightBold,
  },
  h3: {
    fontSize: "1.375rem",
    lineHeight: 1.3,
    fontWeight: typographyTokens.fontWeightBold,
  },
  h4: {
    fontSize: "1.125rem",
    lineHeight: 1.35,
    fontWeight: typographyTokens.fontWeightBold,
  },
  body1: {
    fontSize: "1rem",
    lineHeight: 1.5,
    fontWeight: typographyTokens.fontWeightRegular,
  },
  body2: {
    fontSize: "0.9375rem",
    lineHeight: 1.45,
    fontWeight: typographyTokens.fontWeightRegular,
  },
  button: {
    fontSize: "0.95rem",
    lineHeight: 1.2,
    fontWeight: typographyTokens.fontWeightBold,
    letterSpacing: 0,
    textTransform: "none",
  },
  subtitle1: {
    fontSize: "1rem",
    lineHeight: 1.4,
    fontWeight: typographyTokens.fontWeightMedium,
  },
  caption: {
    fontSize: "0.8125rem",
    lineHeight: 1.35,
    fontWeight: typographyTokens.fontWeightRegular,
  },
};
