import { alpha, Box, Button, Paper, Stack, Typography } from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import { NavLink, Outlet } from "react-router-dom";
import { getDirection } from "../../i18n/config";
import { useCurrentLanguage, useLocalizedPath } from "../../i18n/hooks";

export function AuthLayout() {
  const { t } = useTranslation();
  const language = useCurrentLanguage();
  const toLocalizedPath = useLocalizedPath();

  return (
    <Box
      dir={getDirection(language)}
      sx={(theme) => ({
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 4,
        background: `
          radial-gradient(circle at top right, ${alpha(
            theme.palette.secondary.main,
            0.12
          )}, transparent 24%),
          linear-gradient(180deg, ${alpha(theme.palette.background.default, 0.72)} 0%, ${theme.palette.background.default} 100%)
        `,
      })}
    >
      <Box sx={{ width: "100%", maxWidth: 1100 }}>
        <Paper
          elevation={0}
          sx={(theme) => ({
            borderRadius: theme.custom.radius.panel,
            overflow: "hidden",
            boxShadow: theme.custom.shadow.panel,
          })}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={0}
            sx={{ alignItems: "stretch" }}
          >
            <Box
              sx={(theme) => ({
                flex: { md: 0.95 },
                p: { xs: 2.5, md: 4 },
                color: theme.palette.primary.contrastText,
                background: theme.custom.gradient.brand,
              })}
            >
              <Stack
                spacing={2.5}
                sx={{ height: "100%", justifyContent: "space-between" }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 700, opacity: 0.9, mb: 1.5 }}>
                    {t("auth.layout.badge")}
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      fontSize: { xs: "1.6rem", md: "2.15rem" },
                      lineHeight: 1.6,
                      mb: 2,
                    }}
                  >
                    {t("auth.layout.title")}
                  </Typography>
                  <Typography
                    sx={(theme) => ({
                      color: alpha(theme.palette.primary.contrastText, 0.88),
                      lineHeight: 2,
                    })}
                  >
                    {t("auth.layout.description")}
                  </Typography>
                </Box>

                <Stack spacing={1.5}>
                  {[
                    "auth.layout.feature.fastAccess",
                    "auth.layout.feature.passwordRecovery",
                    "auth.layout.feature.profileUpdate",
                  ].map((itemKey) => (
                    <Paper
                      key={itemKey}
                      elevation={0}
                      sx={(theme) => ({
                        p: 1.5,
                        borderRadius: 3,
                        bgcolor: alpha(theme.palette.background.paper, 0.14),
                        color: theme.palette.primary.contrastText,
                      })}
                    >
                      <Typography sx={{ fontWeight: 600 }}>
                        {t(itemKey)}
                      </Typography>
                    </Paper>
                  ))}
                </Stack>
              </Stack>
            </Box>

            <Box
              sx={(theme) => ({
                flex: 1.05,
                p: { xs: 2, sm: 2.5, md: 3 },
                bgcolor: alpha(theme.palette.background.paper, 0.97),
              })}
            >
              <Stack spacing={2.5}>
                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{ flexWrap: "wrap" }}
                >
                  <Button
                    component={NavLink}
                    to={toLocalizedPath("/auth/login")}
                    end
                    sx={authTabSx}
                  >
                    {t("auth.layout.tab.login")}
                  </Button>
                  <Button
                    component={NavLink}
                    to={toLocalizedPath("/auth/register")}
                    sx={authTabSx}
                  >
                    {t("auth.layout.tab.register")}
                  </Button>
                  <Button
                    component={NavLink}
                    to={toLocalizedPath("/auth/forgot-password")}
                    sx={authTabSx}
                  >
                    {t("auth.layout.tab.forgotPassword")}
                  </Button>
                </Stack>
                <Outlet />
              </Stack>
            </Box>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}

const authTabSx = (theme: Theme) => ({
  minWidth: 0,
  borderRadius: 999,
  px: 2.2,
  py: 0.9,
  color: "text.secondary",
  bgcolor: "background.paper",
  boxShadow: theme.custom.shadow.soft,
  "&.active": {
    color: "primary.contrastText",
    bgcolor: "primary.main",
    boxShadow: theme.custom.shadow.brandSoft,
  },
});
