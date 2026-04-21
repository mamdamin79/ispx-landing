import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enCommon from "../locales/en/common.json";
import faCommon from "../locales/fa/common.json";
import { type AppLanguage, defaultLanguage } from "./config";

export const resources = {
  fa: { common: faCommon },
  en: { common: enCommon },
} as const;

export function initI18n(initialLanguage: AppLanguage = defaultLanguage) {
  if (i18n.isInitialized) {
    return i18n;
  }

  i18n.use(initReactI18next).init({
    resources,
    lng: initialLanguage,
    fallbackLng: defaultLanguage,
    defaultNS: "common",
    interpolation: { escapeValue: false },
  });

  return i18n;
}

export { i18n };
