import { createApp } from "@backstage/app-defaults";
import { UnifiedThemeProvider } from "@backstage/theme";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";

import { createDarkTheme } from "./createDarkTheme";
import { createLightTheme } from "./createLightTheme";

const lightTheme = createLightTheme();
const darkTheme = createDarkTheme();

export const app = createApp({
  apis: [],
  bindRoutes() {},
  themes: [
    {
      id: "quebec-light",
      title: "Quebec clair",
      variant: "light",
      icon: <LightModeOutlinedIcon />,
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={lightTheme}>{children}</UnifiedThemeProvider>
      ),
    },
    {
      id: "quebec-dark",
      title: "Quebec sombre",
      variant: "dark",
      icon: <DarkModeOutlinedIcon />,
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={darkTheme}>{children}</UnifiedThemeProvider>
      ),
    },
  ],
});
