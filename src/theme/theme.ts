import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  direction: "rtl",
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
          direction: "rtl",
        },
        input: {
          direction: "rtl",
          textAlign: "right",
          "&::placeholder": {
            direction: "rtl",
            textAlign: "right",
            opacity: 1,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        input: {
          textAlign: "right",
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          right: 28,
          left: "auto",
          transformOrigin: "top right",
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          textAlign: "right",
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
          direction: "rtl",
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
