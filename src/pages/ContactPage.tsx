import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel, PageIntro } from "../components/common";

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        description={t("contact.description")}
      />
      <ContentPanel
        title={t("contact.panelTitle")}
        description={t("contact.panelDescription")}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {[
            ["contact.info.phone.title", "contact.info.phone.value"],
            ["contact.info.email.title", "contact.info.email.value"],
            ["contact.info.address.title", "contact.info.address.value"],
            ["contact.info.hours.title", "contact.info.hours.value"],
          ].map(([title, value]) => (
            <Paper
              key={title}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: alpha("#ffffff", 0.92),
                boxShadow: "0 12px 26px rgba(15, 23, 42, 0.06)",
              }}
            >
              <Typography sx={{ fontWeight: 700, color: "#16324f", mb: 0.75 }}>
                {t(title)}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.9 }}
              >
                {t(value)}
              </Typography>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
