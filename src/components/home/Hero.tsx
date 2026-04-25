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
      sx={(theme) => ({
        p: { xs: 2, sm: 2.5, md: 3.5 },
        borderRadius: theme.custom.radius.panel,
        color: theme.palette.primary.contrastText,
        position: "relative",
        overflow: "hidden",
        background: theme.custom.gradient.brand,
        boxShadow: theme.custom.shadow.brandPanel,
      })}
    >
      <Box
        sx={(theme) => ({
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 15% 20%, ${alpha(
            theme.palette.background.paper,
            0.14
          )}, transparent 24%)`,
        })}
      />

      <Stack spacing={2} sx={{ position: "relative", zIndex: 1 }}>
        <Chip
          label={t("hero.chip")}
          sx={(theme) => ({
            alignSelf: "flex-start",
            maxWidth: "100%",
            bgcolor: alpha(theme.palette.background.paper, 0.16),
            color: theme.palette.primary.contrastText,
            fontWeight: 600,
            boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
            "& .MuiChip-label": {
              px: { xs: 1.25, sm: 1.5 },
              whiteSpace: "normal",
            },
          })}
        />

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            lineHeight: 1.5,
            fontSize: { xs: "1.35rem", sm: "1.6rem", md: "2.1rem" },
          }}
        >
          {t("hero.title")}
        </Typography>

        <Typography
          variant="body1"
          sx={(theme) => ({
            lineHeight: 2,
            color: alpha(theme.palette.primary.contrastText, 0.92),
            maxWidth: 760,
            fontSize: { xs: "0.92rem", sm: "1rem" },
          })}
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
            sx={(theme) => ({
              width: { xs: "100%", sm: "auto" },
              bgcolor: theme.palette.background.paper,
              color: theme.palette.primary.main,
              borderRadius: theme.custom.radius.pill,
              px: 3,
              py: 1,
              fontWeight: 700,
              boxShadow: "0 14px 28px rgba(0,0,0,0.14)",
              "&:hover": {
                bgcolor: theme.custom.surface.muted,
              },
            })}
          >
            {t("hero.primaryCta")}
          </Button>
          <Button
            variant="outlined"
            sx={(theme) => ({
              width: { xs: "100%", sm: "auto" },
              borderRadius: theme.custom.radius.pill,
              px: 3,
              py: 1,
              color: theme.palette.primary.contrastText,
              borderColor: "transparent",
              bgcolor: alpha(theme.palette.background.paper, 0.08),
              boxShadow: "0 10px 24px rgba(0,0,0,0.10)",
              "&:hover": {
                borderColor: "transparent",
                bgcolor: alpha(theme.palette.background.paper, 0.12),
              },
            })}
          >
            {t("hero.secondaryCta")}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
