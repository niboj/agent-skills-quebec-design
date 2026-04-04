import {
  createBaseThemeOptions,
  createUnifiedTheme,
  genPageTheme,
  shapes,
  type UnifiedTheme,
} from "@backstage/theme";
import type { ThemeOptions } from "@mui/material/styles";

import { colorTokens } from "./colors";
import { radius } from "./radius";
import { buildMuiShadows } from "./shadows";
import { spacing } from "./spacing";
import { typography } from "./typography";

export function createDarkTheme(): UnifiedTheme {
  const colors = colorTokens.dark;

  const components: ThemeOptions["components"] = {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: radius.md,
          fontWeight: 700,
          paddingInline: spacing(2),
        },
        outlined: {
          borderColor: colors.border.strong,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: radius.lg,
          border: `1px solid ${colors.border.subtle}`,
          backgroundColor: colors.surface.raised,
          boxShadow: buildMuiShadows()[2],
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: colors.surface.raised,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.surface.sunken,
          color: colors.text.primary,
          borderBottom: `1px solid ${colors.border.subtle}`,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: colors.primary.light,
          height: 3,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
  };

  return createUnifiedTheme({
    ...createBaseThemeOptions({
      palette: {
        mode: "dark",
        primary: colors.primary,
        secondary: colors.secondary,
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        info: colors.info,
        background: {
          default: colors.surface.canvas,
          paper: colors.surface.raised,
        },
        text: {
          primary: colors.text.primary,
          secondary: colors.text.secondary,
          disabled: colors.text.disabled,
        },
        divider: colors.border.subtle,
      },
      typography,
    }),
    fontFamily: typography.fontFamily,
    spacing,
    shape: {
      borderRadius: radius.md,
    },
    shadows: buildMuiShadows(),
    defaultPageTheme: "documentation",
    pageTheme: {
      home: genPageTheme({
        colors: [colors.primary.main, colors.info.main],
        shape: shapes.wave2,
      }),
      documentation: genPageTheme({
        colors: [colors.secondary.main, colors.primary.dark],
        shape: shapes.round,
      }),
    },
    components,
  });
}
