import { CssBaseline, ThemeProvider } from "@mui/material";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { AppLayout, AuthLayout } from "./components";
import {
  type AppLanguage,
  defaultLanguage,
  getDirection,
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

function LocalizedRoutes() {
  const language = useCurrentLanguage();
  const { i18n } = useTranslation();
  const direction = getDirection(language);
  const theme = useMemo(() => createAppTheme(direction), [direction]);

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
        <Route element={<AppLayout />}>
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

function LangBoundary() {
  const { lang } = useParams();
  if (!lang || !isSupportedLanguage(lang)) {
    return <Navigate to={`/${defaultLanguage}`} replace />;
  }
  return <LocalizedRoutes />;
}

export function App() {
  const preferredLanguage: AppLanguage = getPreferredLanguage();

  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={`/${preferredLanguage}`} replace />}
      />
      <Route path=":lang/*" element={<LangBoundary />} />
      <Route
        path="*"
        element={<Navigate to={`/${defaultLanguage}`} replace />}
      />
    </Routes>
  );
}
