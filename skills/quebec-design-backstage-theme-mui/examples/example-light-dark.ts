import { createDarkTheme } from "../templates/createDarkTheme";
import { createLightTheme } from "../templates/createLightTheme";

export const lightTheme = createLightTheme();
export const darkTheme = createDarkTheme();

export const themeRegistry = {
  light: lightTheme,
  dark: darkTheme,
} as const;
