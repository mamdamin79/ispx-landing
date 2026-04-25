import { alpha, Box, Paper, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

type MainContentProps = {
  titleKey: string;
  descriptionKey: string;
  boxTitleKey: string;
  boxDescriptionKey: string;
};

export function MainContent({
  titleKey,
  descriptionKey,
  boxTitleKey,
  boxDescriptionKey,
}: MainContentProps) {
  const { t } = useTranslation();

  return (
    <Paper
      id="home-section-content"
      elevation={0}
      sx={(theme) => ({
        borderRadius: theme.custom.radius.panel,
        scrollMarginTop: { xs: 156, sm: 136, lg: 118 },
        overflow: "hidden",
        bgcolor: alpha(theme.palette.background.paper, 0.96),
        boxShadow: theme.custom.shadow.panel,
      })}
    >
      <Box
        sx={(theme) => ({
          px: { xs: 2, md: 3 },
          py: { xs: 1.8, md: 2.2 },
          background: `linear-gradient(180deg, ${theme.custom.surface.muted} 0%, ${alpha(
            theme.palette.primary.light,
            0.12
          )} 100%)`,
        })}
      >
        <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
          {t(titleKey)}
        </Typography>
      </Box>

      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Typography
          variant="body1"
          sx={{ color: "text.secondary", lineHeight: 2, mb: 2.5 }}
        >
          {t(descriptionKey)}
        </Typography>

        <Box
          sx={(theme) => ({
            minHeight: { xs: 220, sm: 280, md: 340 },
            borderRadius: theme.custom.radius.card,
            p: { xs: 2, md: 3 },
            bgcolor: theme.custom.surface.muted,
            boxShadow: `inset 0 2px 12px ${alpha(theme.palette.text.primary, 0.08)}`,
          })}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, color: "text.primary", mb: 1 }}
          >
            {t(boxTitleKey)}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ lineHeight: 2, whiteSpace: "pre-line" }}
          >
            {t(boxDescriptionKey)}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}
