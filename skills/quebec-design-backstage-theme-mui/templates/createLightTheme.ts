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

export function createLightTheme(): UnifiedTheme {
  const colors = colorTokens.light;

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
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: radius.lg,
          border: `1px solid ${colors.border.subtle}`,
          boxShadow: buildMuiShadows()[4],
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.surface.raised,
          color: colors.text.primary,
          borderBottom: `1px solid ${colors.border.subtle}`,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: colors.primary.main,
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
        mode: "light",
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
    defaultPageTheme: "home",
    pageTheme: {
      home: genPageTheme({
        colors: [colors.primary.main, colors.secondary.main],
        shape: shapes.wave,
      }),
      documentation: genPageTheme({
        colors: [colors.info.main, colors.primary.main],
        shape: shapes.round,
      }),
    },
    components,
  });
}
