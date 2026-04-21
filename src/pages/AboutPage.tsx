import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel, PageIntro } from "../components/common";

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        description={t("about.description")}
      />
      <ContentPanel
        title={t("about.panelTitle")}
        description={t("about.panelDescription")}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {[
            "about.feature.transparency",
            "about.feature.execution",
            "about.feature.eservices",
            "about.feature.support",
          ].map((item) => (
            <Paper
              key={item}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: alpha("#ffffff", 0.92),
                boxShadow: "0 12px 26px rgba(15, 23, 42, 0.06)",
              }}
            >
              <Typography sx={{ fontWeight: 700, color: "#16324f" }}>
                {t(item)}
              </Typography>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
