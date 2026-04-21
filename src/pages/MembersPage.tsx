import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel, PageIntro } from "../components/common";

const memberHighlights = [
  [
    "members.highlight.contractors.title",
    "members.highlight.contractors.description",
  ],
  [
    "members.highlight.profiles.title",
    "members.highlight.profiles.description",
  ],
  ["members.highlight.search.title", "members.highlight.search.description"],
];

export function MembersPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow={t("members.eyebrow")}
        title={t("members.title")}
        description={t("members.description")}
      />
      <ContentPanel
        title={t("members.panelTitle")}
        description={t("members.panelDescription")}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {memberHighlights.map(([title, description]) => (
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
                {t(description)}
              </Typography>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
