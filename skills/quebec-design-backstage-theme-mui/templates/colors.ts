export type ThemeMode = "light" | "dark";

type ColorScale = {
  light: string;
  main: string;
  dark: string;
  contrastText: string;
};

type SurfaceTokens = {
  canvas: string;
  sunken: string;
  raised: string;
};

type TextTokens = {
  primary: string;
  secondary: string;
  inverse: string;
  disabled: string;
};

type BorderTokens = {
  subtle: string;
  strong: string;
  focus: string;
};

export interface QuebecMuiColorTokens {
  primary: ColorScale;
  secondary: ColorScale;
  success: ColorScale;
  warning: ColorScale;
  error: ColorScale;
  info: ColorScale;
  neutral: {
    0: string;
    50: string;
    100: string;
    200: string;
    300: string;
    500: string;
    700: string;
    900: string;
  };
  surface: SurfaceTokens;
  text: TextTokens;
  border: BorderTokens;
}

export const colorTokens: Record<ThemeMode, QuebecMuiColorTokens> = {
  light: {
    primary: { light: "#4f82ba", main: "#0b5ea8", dark: "#083f70", contrastText: "#ffffff" },
    secondary: { light: "#6883a5", main: "#3e5875", dark: "#2b3c50", contrastText: "#ffffff" },
    success: { light: "#4d8b66", main: "#23633f", dark: "#15432a", contrastText: "#ffffff" },
    warning: { light: "#d59d41", main: "#8f6114", dark: "#65440d", contrastText: "#ffffff" },
    error: { light: "#da7474", main: "#a83434", dark: "#712121", contrastText: "#ffffff" },
    info: { light: "#4d8fba", main: "#1b6f9b", dark: "#144c6a", contrastText: "#ffffff" },
    neutral: {
      0: "#ffffff",
      50: "#f6f8fb",
      100: "#ecf1f7",
      200: "#dfe7f0",
      300: "#c8d3df",
      500: "#7a8796",
      700: "#465160",
      900: "#1b1f23",
    },
    surface: {
      canvas: "#f6f8fb",
      sunken: "#ecf1f7",
      raised: "#ffffff",
    },
    text: {
      primary: "#1b1f23",
      secondary: "#465160",
      inverse: "#ffffff",
      disabled: "#7a8796",
    },
    border: {
      subtle: "#c8d3df",
      strong: "#7a8796",
      focus: "#0b5ea8",
    },
  },
  dark: {
    primary: { light: "#6ea2dc", main: "#4f8fd1", dark: "#315d8b", contrastText: "#0b1117" },
    secondary: { light: "#92a7c3", main: "#7088a4", dark: "#4f6177", contrastText: "#0b1117" },
    success: { light: "#6eb08a", main: "#4e8e68", dark: "#29503a", contrastText: "#0b1117" },
    warning: { light: "#ebbc6b", main: "#d09528", dark: "#865e1d", contrastText: "#0b1117" },
    error: { light: "#f19797", main: "#d46262", dark: "#8f3a3a", contrastText: "#0b1117" },
    info: { light: "#7ab7de", main: "#4e98c7", dark: "#255d80", contrastText: "#0b1117" },
    neutral: {
      0: "#ffffff",
      50: "#d7e0ea",
      100: "#b7c3cf",
      200: "#8794a3",
      300: "#667483",
      500: "#4b5560",
      700: "#1f2832",
      900: "#0f141a",
    },
    surface: {
      canvas: "#0f141a",
      sunken: "#151d26",
      raised: "#1b2530",
    },
    text: {
      primary: "#f4f7fb",
      secondary: "#c1ccd8",
      inverse: "#0f141a",
      disabled: "#8794a3",
    },
    border: {
      subtle: "#33414f",
      strong: "#667483",
      focus: "#6ea2dc",
    },
  },
};
