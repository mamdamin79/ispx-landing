import { createTheme } from "@mui/material/styles";

type AppDirection = "rtl" | "ltr";

export function createAppTheme(direction: AppDirection) {
  const isRtl = direction === "rtl";

  return createTheme({
    direction,
    typography: {
      fontFamily: '"Vazirmatn", "Tahoma", sans-serif',
      h4: {
        fontWeight: 900,
      },
      h6: {
        fontWeight: 800,
      },
      button: {
        fontWeight: 700,
      },
    },
    components: {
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
            backgroundColor: "#eef3f8",
            color: "#0f172a",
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
