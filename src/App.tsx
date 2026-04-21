import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components";
import {
  AboutPage,
  ContactPage,
  FaqPage,
  HomePage,
  MembersPage,
  RegisterPage,
} from "./pages";

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="members" element={<MembersPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
