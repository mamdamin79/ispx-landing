export const supportedLanguages = ["fa", "en"] as const;
export type AppLanguage = (typeof supportedLanguages)[number];
export type AppColorMode = "light" | "dark";

export const defaultLanguage: AppLanguage = "fa";
export const languageStorageKey = "app-language";
export const colorModeStorageKey = "app-color-mode";

export function isSupportedLanguage(value: string): value is AppLanguage {
  return supportedLanguages.includes(value as AppLanguage);
}

export function getDirection(language: AppLanguage): "rtl" | "ltr" {
  return language === "fa" ? "rtl" : "ltr";
}

export function getPreferredLanguage(): AppLanguage {
  const saved = localStorage.getItem(languageStorageKey);
  if (saved && isSupportedLanguage(saved)) {
    return saved;
  }

  const browserLang = navigator.language.toLowerCase();
  return browserLang.startsWith("fa") ? "fa" : defaultLanguage;
}

export function getPreferredColorMode(): AppColorMode {
  const saved = localStorage.getItem(colorModeStorageKey);
  if (saved === "light" || saved === "dark") {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function buildLocalizedPath(
  language: AppLanguage,
  path: string
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const cleanPath = stripLanguagePrefix(normalizedPath);
  return `/${language}${cleanPath === "/" ? "" : cleanPath}`;
}

export function stripLanguagePrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return "/";
  }

  if (isSupportedLanguage(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}
