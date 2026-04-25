import { CssBaseline, ThemeProvider } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { AppLayout, AuthLayout } from "./components";
import {
  type AppColorMode,
  type AppLanguage,
  colorModeStorageKey,
  defaultLanguage,
  getDirection,
  getPreferredColorMode,
  getPreferredLanguage,
  isSupportedLanguage,
  languageStorageKey,
} from "./i18n/config";
import { useCurrentLanguage } from "./i18n/hooks";
import {
  AboutPage,
  AuthRegisterPage,
  ContactPage,
  FaqPage,
  ForgotPasswordPage,
  HomePage,
  LoginPage,
  MembersPage,
} from "./pages";
import { createAppTheme } from "./theme";

type LocalizedRoutesProps = {
  mode: AppColorMode;
  onToggleMode: () => void;
};

function LocalizedRoutes({ mode, onToggleMode }: LocalizedRoutesProps) {
  const language = useCurrentLanguage();
  const { i18n } = useTranslation();
  const direction = getDirection(language);
  const theme = useMemo(
    () => createAppTheme(direction, mode),
    [direction, mode]
  );

  useEffect(() => {
    if (i18n.language !== language) {
      void i18n.changeLanguage(language);
    }
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    localStorage.setItem(languageStorageKey, language);
  }, [direction, i18n, language]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="login" replace />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<AuthRegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="*" element={<Navigate to="login" replace />} />
        </Route>
        <Route element={<AppLayout mode={mode} onToggleMode={onToggleMode} />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="members" element={<MembersPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

type LangBoundaryProps = {
  mode: AppColorMode;
  onToggleMode: () => void;
};

function LangBoundary({ mode, onToggleMode }: LangBoundaryProps) {
  const { lang } = useParams();
  if (!lang || !isSupportedLanguage(lang)) {
    return <Navigate to={`/${defaultLanguage}`} replace />;
  }
  return <LocalizedRoutes mode={mode} onToggleMode={onToggleMode} />;
}

export function App() {
  const preferredLanguage: AppLanguage = getPreferredLanguage();
  const [mode, setMode] = useState<AppColorMode>(getPreferredColorMode);

  useEffect(() => {
    localStorage.setItem(colorModeStorageKey, mode);
  }, [mode]);

  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={`/${preferredLanguage}`} replace />}
      />
      <Route
        path=":lang/*"
        element={
          <LangBoundary
            mode={mode}
            onToggleMode={() =>
              setMode((previousMode) =>
                previousMode === "light" ? "dark" : "light"
              )
            }
          />
        }
      />
      <Route
        path="*"
        element={<Navigate to={`/${defaultLanguage}`} replace />}
      />
    </Routes>
  );
}
