import { alpha, createTheme } from "@mui/material/styles";

type AppDirection = "rtl" | "ltr";
type AppMode = "light" | "dark";

type AppCustomTheme = {
  radius: {
    panel: {
      xs: string;
      md: string;
    };
    card: string;
    control: string;
    pill: number;
  };
  surface: {
    soft: string;
    muted: string;
  };
  text: {
    heading: string;
  };
  border: {
    subtle: string;
  };
  shadow: {
    soft: string;
    card: string;
    panel: string;
    brandSoft: string;
    brandPanel: string;
  };
  gradient: {
    brand: string;
  };
};

declare module "@mui/material/styles" {
  interface Theme {
    custom: AppCustomTheme;
  }

  interface ThemeOptions {
    custom?: Partial<AppCustomTheme>;
  }
}

export function createAppTheme(direction: AppDirection, mode: AppMode) {
  const isRtl = direction === "rtl";
  const isDark = mode === "dark";

  const palette = {
    mode,
    primary: isDark
      ? {
          main: "#4f8fcb",
          light: "#73a8d8",
          dark: "#35699c",
          contrastText: "#ffffff",
        }
      : {
          main: "#163a63",
          light: "#21558f",
          dark: "#112f4f",
          contrastText: "#ffffff",
        },
    secondary: {
      main: isDark ? "#3ea6b7" : "#2563a6",
    },
    text: isDark
      ? {
          primary: "#e5edf5",
          secondary: "#a6b4c3",
        }
      : {
          primary: "#0f172a",
          secondary: "#475569",
        },
    background: isDark
      ? {
          default: "#0b1220",
          paper: "#111a2b",
        }
      : {
          default: "#eef3f8",
          paper: "#ffffff",
        },
    divider: isDark ? alpha("#cbd5e1", 0.14) : alpha("#16324f", 0.1),
  } as const;

  return createTheme({
    direction,
    palette,
    custom: {
      radius: {
        panel: {
          xs: "16px",
          md: "18px",
        },
        card: "12px",
        control: "10px",
        pill: 999,
      },
      surface: {
        soft: isDark ? alpha("#152238", 0.92) : alpha("#ffffff", 0.94),
        muted: isDark ? alpha("#1a2a43", 0.88) : alpha("#f8fbff", 0.95),
      },
      text: {
        heading: isDark ? "#d8e5f4" : "#16324f",
      },
      border: {
        subtle: isDark ? alpha("#cbd5e1", 0.16) : alpha("#16324f", 0.08),
      },
      shadow: {
        soft: isDark
          ? "0 8px 22px rgba(2, 6, 23, 0.45)"
          : "0 8px 22px rgba(15, 23, 42, 0.06)",
        card: isDark
          ? "0 12px 26px rgba(2, 6, 23, 0.48)"
          : "0 12px 26px rgba(15, 23, 42, 0.06)",
        panel: isDark
          ? "0 16px 32px rgba(2, 6, 23, 0.52)"
          : "0 16px 32px rgba(15, 23, 42, 0.08)",
        brandSoft: isDark
          ? "0 14px 28px rgba(47, 111, 168, 0.32)"
          : "0 14px 28px rgba(22, 58, 99, 0.18)",
        brandPanel: isDark
          ? "0 24px 50px rgba(17, 35, 64, 0.42)"
          : "0 24px 50px rgba(22, 58, 99, 0.24)",
      },
      gradient: {
        brand: isDark
          ? "linear-gradient(135deg, #1f3e63 0%, #2d608f 100%)"
          : "linear-gradient(135deg, #163a63 0%, #21558f 100%)",
      },
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: '"Vazirmatn", "Tahoma", sans-serif',
      fontWeightLight: 300,
      fontWeightRegular: 400,
      fontWeightMedium: 500,
      fontWeightBold: 600,
      h4: {
        fontWeight: 700,
      },
      h6: {
        fontWeight: 600,
      },
      button: {
        fontWeight: 500,
      },
    },
    components: {
      MuiTypography: {
        styleOverrides: {
          root: {
            fontWeight: 400,
          },
        },
      },
      MuiInputBase: {
        styleOverrides: {
          root: {
            direction,
          },
          input: isRtl
            ? {
                direction: "rtl",
                textAlign: "right",
                "&::placeholder": {
                  direction: "rtl",
                  textAlign: "right",
                  opacity: 1,
                },
              }
            : {
                direction: "ltr",
                textAlign: "left",
              },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          input: {
            textAlign: isRtl ? "right" : "left",
          },
          notchedOutline: isRtl
            ? {
                direction: "rtl",
                textAlign: "right",
              }
            : undefined,
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: isRtl
            ? {
                right: 14,
                left: "unset",
                transformOrigin: "top right",
                "&.MuiInputLabel-outlined": {
                  transform: "translate(-4px, 16px) scale(1)",
                },
                "&.MuiInputLabel-outlined.MuiInputLabel-shrink": {
                  transform: "translate(-4px, -9px) scale(0.75)",
                },
              }
            : undefined,
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: {
            textAlign: isRtl ? "right" : "left",
            marginRight: 0,
            marginLeft: 0,
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          "@font-face": [
            {
              fontFamily: "Vazirmatn",
              fontStyle: "normal",
              fontWeight: 400,
              fontDisplay: "swap",
              src: 'url("/fonts/Vazirmatn-Regular.woff2") format("woff2")',
            },
            {
              fontFamily: "Vazirmatn",
              fontStyle: "normal",
              fontWeight: 500,
              fontDisplay: "swap",
              src: 'url("/fonts/Vazirmatn-Medium.woff2") format("woff2")',
            },
            {
              fontFamily: "Vazirmatn",
              fontStyle: "normal",
              fontWeight: 700,
              fontDisplay: "swap",
              src: 'url("/fonts/Vazirmatn-Bold.woff2") format("woff2")',
            },
            {
              fontFamily: "Vazirmatn",
              fontStyle: "normal",
              fontWeight: 900,
              fontDisplay: "swap",
              src: 'url("/fonts/Vazirmatn-Black.woff2") format("woff2")',
            },
          ],
          html: {
            direction,
          },
          "html, body, #root": {
            minHeight: "100%",
          },
          body: {
            margin: 0,
            fontFamily: '"Vazirmatn", "Tahoma", sans-serif',
            backgroundColor: palette.background.default,
            color: palette.text.primary,
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
          },
          "*, *::before, *::after": {
            boxSizing: "border-box",
          },
        },
      },
    },
  });
}
