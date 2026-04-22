import {
  alpha,
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { useLocalizedPath } from "../../i18n/hooks";

export function Hero() {
  const { t } = useTranslation();
  const toLocalizedPath = useLocalizedPath();

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5, md: 3.5 },
        borderRadius: { xs: 4, md: 6 },
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #163a63 0%, #2563a6 100%)",
        boxShadow: "0 24px 50px rgba(22, 58, 99, 0.24)",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 15% 20%, ${alpha(
            "#ffffff",
            0.14
          )}, transparent 24%)`,
        }}
      />

      <Stack spacing={2} sx={{ position: "relative", zIndex: 1 }}>
        <Chip
          label={t("hero.chip")}
          sx={{
            alignSelf: "flex-start",
            maxWidth: "100%",
            bgcolor: alpha("#ffffff", 0.16),
            color: "#fff",
            fontWeight: 700,
            boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
            "& .MuiChip-label": {
              px: { xs: 1.25, sm: 1.5 },
              whiteSpace: "normal",
            },
          }}
        />

        <Typography
          variant="h4"
          sx={{
            fontWeight: 900,
            lineHeight: 1.5,
            fontSize: { xs: "1.35rem", sm: "1.6rem", md: "2.1rem" },
          }}
        >
          {t("hero.title")}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            lineHeight: 2,
            color: alpha("#ffffff", 0.92),
            maxWidth: 760,
            fontSize: { xs: "0.92rem", sm: "1rem" },
          }}
        >
          {t("hero.description")}
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ flexWrap: "wrap" }}
        >
          <Button
            component={NavLink}
            to={toLocalizedPath("/auth/login")}
            variant="contained"
            sx={{
              width: { xs: "100%", sm: "auto" },
              bgcolor: "#fff",
              color: "#163a63",
              borderRadius: 999,
              px: 3,
              py: 1,
              fontWeight: 800,
              boxShadow: "0 14px 28px rgba(0,0,0,0.14)",
              "&:hover": {
                bgcolor: "#f8fafc",
              },
            }}
          >
            {t("hero.primaryCta")}
          </Button>
          <Button
            variant="outlined"
            sx={{
              width: { xs: "100%", sm: "auto" },
              borderRadius: 999,
              px: 3,
              py: 1,
              color: "#fff",
              borderColor: "transparent",
              bgcolor: alpha("#ffffff", 0.08),
              boxShadow: "0 10px 24px rgba(0,0,0,0.10)",
              "&:hover": {
                borderColor: "transparent",
                bgcolor: alpha("#ffffff", 0.12),
              },
            }}
          >
            {t("hero.secondaryCta")}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
