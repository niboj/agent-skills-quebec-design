import { createBaseThemeOptions, createUnifiedTheme } from "@backstage/theme";

import { radius } from "../templates/radius";
import { buildMuiShadows } from "../templates/shadows";
import { spacing } from "../templates/spacing";
import { typography } from "../templates/typography";

const institutionalColors = {
  primary: { light: "#366ea8", main: "#0b4f8a", dark: "#08375f", contrastText: "#ffffff" },
  secondary: { light: "#8394a6", main: "#5a6b7d", dark: "#3d4a58", contrastText: "#ffffff" },
  success: { light: "#5d9a73", main: "#316947", dark: "#1e4730", contrastText: "#ffffff" },
  warning: { light: "#dfad53", main: "#9a6d1d", dark: "#6c4d15", contrastText: "#ffffff" },
  error: { light: "#e28686", main: "#ad4545", dark: "#7b2f2f", contrastText: "#ffffff" },
  info: { light: "#5ea2cd", main: "#2e7da8", dark: "#1f5572", contrastText: "#ffffff" },
  surface: {
    canvas: "#f4f7fa",
    raised: "#ffffff",
  },
  text: {
    primary: "#182028",
    secondary: "#4b5a69",
    disabled: "#748191",
  },
  border: {
    subtle: "#ccd6e0",
    focus: "#0b4f8a",
  },
};

export const institutionalTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      mode: "light",
      primary: institutionalColors.primary,
      secondary: institutionalColors.secondary,
      success: institutionalColors.success,
      warning: institutionalColors.warning,
      error: institutionalColors.error,
      info: institutionalColors.info,
      background: {
        default: institutionalColors.surface.canvas,
        paper: institutionalColors.surface.raised,
      },
      text: {
        primary: institutionalColors.text.primary,
        secondary: institutionalColors.text.secondary,
        disabled: institutionalColors.text.disabled,
      },
      divider: institutionalColors.border.subtle,
    },
    typography,
  }),
  fontFamily: typography.fontFamily,
  spacing,
  shape: { borderRadius: radius.md },
  shadows: buildMuiShadows(),
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          borderRadius: radius.md,
        },
      },
    },
  },
});
