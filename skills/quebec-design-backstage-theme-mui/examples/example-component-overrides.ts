import type { ThemeOptions } from "@mui/material/styles";

import { colorTokens } from "../templates/colors";
import { radius } from "../templates/radius";
import { spacing } from "../templates/spacing";

const colors = colorTokens.light;

export const componentOverrides: ThemeOptions["components"] = {
  MuiButton: {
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
      },
    },
  },
  MuiTabs: {
    styleOverrides: {
      indicator: {
        backgroundColor: colors.primary.main,
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      variant: "outlined",
      fullWidth: true,
    },
  },
};
