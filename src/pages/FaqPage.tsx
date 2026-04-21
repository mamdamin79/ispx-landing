import { Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel, PageIntro } from "../components/common";

export function FaqPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow={t("faq.eyebrow")}
        title={t("faq.title")}
        description={t("faq.description")}
      />
      <ContentPanel
        title={t("faq.panelTitle")}
        description={t("faq.panelDescription")}
      />
    </Stack>
  );
}
