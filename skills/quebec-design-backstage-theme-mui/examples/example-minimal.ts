import { createBaseThemeOptions, createUnifiedTheme } from "@backstage/theme";

import { colorTokens } from "../templates/colors";
import { typography } from "../templates/typography";

const colors = colorTokens.light;

export const minimalTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      mode: "light",
      primary: colors.primary,
      secondary: colors.secondary,
      background: {
        default: colors.surface.canvas,
        paper: colors.surface.raised,
      },
      text: {
        primary: colors.text.primary,
        secondary: colors.text.secondary,
      },
    },
    typography,
  }),
  fontFamily: typography.fontFamily,
});
