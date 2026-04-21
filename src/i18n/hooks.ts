import { useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  type AppLanguage,
  buildLocalizedPath,
  defaultLanguage,
  isSupportedLanguage,
} from "./config";

export function useCurrentLanguage(): AppLanguage {
  const { lang } = useParams();
  return lang && isSupportedLanguage(lang) ? lang : defaultLanguage;
}

export function useLocalizedPath() {
  const lang = useCurrentLanguage();

  return useCallback(
    (path: string) => {
      return buildLocalizedPath(lang, path);
    },
    [lang]
  );
}
