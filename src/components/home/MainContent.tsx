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
      elevation={0}
      sx={{
        borderRadius: { xs: 4, md: 5 },
        overflow: "hidden",
        bgcolor: alpha("#ffffff", 0.96),
        boxShadow: "0 20px 44px rgba(15, 23, 42, 0.08)",
      }}
    >
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: { xs: 1.8, md: 2.2 },
          background: "linear-gradient(180deg, #f8fbff 0%, #eef4fa 100%)",
        }}
      >
        <Typography sx={{ fontWeight: 800, color: "#16324f" }}>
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
          sx={{
            minHeight: { xs: 220, sm: 280, md: 340 },
            borderRadius: 4,
            p: { xs: 2, md: 3 },
            bgcolor: "#f8fbfd",
            boxShadow: "inset 0 2px 12px rgba(15, 23, 42, 0.04)",
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "#16324f", mb: 1 }}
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
