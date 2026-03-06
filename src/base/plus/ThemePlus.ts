// ============================================================
// ThemePlus — Theme configuration & common helpers
// ============================================================

import {createTheme} from "@mui/material/styles";

//region types

export type CssBackgroundColor = string | undefined;

export type TypeTextColor =
  | "textPrimary"
  | "textSecondary"
  | "textDisabled"
  | "primary"
  | "primaryDark"
  | "primaryLight"
  | "secondary"
  | "secondaryDark"
  | "secondaryLight"
  | "success"
  | "successDark"
  | "successLight"
  | "error"
  | "errorDark"
  | "errorLight"
  | "warning"
  | "warningDark"
  | "warningLight"
  | "info"
  | "infoDark"
  | "infoLight"
  | "black"
  | "white"
  | "textInverse"
  | "transparent";

//endregion

//region theme

const baseTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1b3a5c",
      dark: "#0f2440",
      light: "#3a6b9f"
    },
    secondary: {
      main: "#6c757d",
      dark: "#495057",
      light: "#adb5bd"
    },
    success: {
      main: "#28a745",
      dark: "#1e7e34",
      light: "#71d88a"
    },
    error: {
      main: "#dc3545",
      dark: "#bd2130",
      light: "#f1707a"
    },
    warning: {
      main: "#f0ad4e",
      dark: "#d39e00",
      light: "#ffd580"
    },
    info: {
      main: "#17a2b8",
      dark: "#117a8b",
      light: "#63d0df"
    },
    background: {
      default: "#f5f6fa",
      paper: "#ffffff"
    }
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif"
  }
});

const themeCommon = {
  gapStd: 16,
  gapHalf: 8,
  gapQuarter: 4,
  sizeDivider: 1,
  indicatorHealthy: "#28a745",
  indicatorDegraded: "#f0ad4e",
  indicatorDown: "#dc3545",
  borderColor: "#dee2e6",
  bgcolorDefault: "#f5f6fa",
  panDefault: "#3a6b9f",
  bgcolorTooltip: "#333333",
  headerHeight: 48,

  color: (color: TypeTextColor): string =>
  {
    switch(color)
    {
      case "textPrimary":
        return baseTheme.palette.text.primary;
      case "textSecondary":
        return baseTheme.palette.text.secondary;
      case "textDisabled":
        return baseTheme.palette.text.disabled;

      case "primary":
        return baseTheme.palette.primary.main;
      case "primaryDark":
        return baseTheme.palette.primary.dark;
      case "primaryLight":
        return baseTheme.palette.primary.light;

      case "secondary":
        return baseTheme.palette.secondary.main;
      case "secondaryDark":
        return baseTheme.palette.secondary.dark;
      case "secondaryLight":
        return baseTheme.palette.secondary.light;

      case "success":
        return baseTheme.palette.success.main;
      case "successDark":
        return baseTheme.palette.success.dark;
      case "successLight":
        return baseTheme.palette.success.light;

      case "error":
        return baseTheme.palette.error.main;
      case "errorDark":
        return baseTheme.palette.error.dark;
      case "errorLight":
        return baseTheme.palette.error.light;

      case "warning":
        return baseTheme.palette.warning.main;
      case "warningDark":
        return baseTheme.palette.warning.dark;
      case "warningLight":
        return baseTheme.palette.warning.light;

      case "info":
        return baseTheme.palette.info.main;
      case "infoDark":
        return baseTheme.palette.info.dark;
      case "infoLight":
        return baseTheme.palette.info.light;

      case "black":
        return baseTheme.palette.common.black;

      case "white":
        return baseTheme.palette.common.white;

      case "textInverse":
        return baseTheme.palette.background.paper;

      case "transparent":
        return "transparent";

      default:
        return "";
    }
  }
};

const theme = Object.assign(baseTheme, {common: themeCommon});

export default theme;
export const muiTheme = baseTheme;
export const gapStd = theme.common.gapStd;
export const gapHalf = theme.common.gapHalf;
export const gapQuarter = theme.common.gapQuarter;
