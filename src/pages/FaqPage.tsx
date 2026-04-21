import { Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel, FaqAccordionList } from "../components/common";
import { faqItems } from "../data/siteData";

export function FaqPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5}>
      <ContentPanel title={t("faq.panelTitle")}>
        <FaqAccordionList items={faqItems} t={t} />
      </ContentPanel>
    </Stack>
  );
}
