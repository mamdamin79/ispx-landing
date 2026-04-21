import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout, AuthLayout } from "./components";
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

export function App() {
  return (
    <Routes>
      <Route path="auth" element={<AuthLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<AuthRegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<Navigate to="/auth/login" replace />} />
      </Route>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="members" element={<MembersPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
