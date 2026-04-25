import { alpha, Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { NewsItem } from "../../data";

const RIGHT_DRAWER_WIDTH = 300;

type RightSidebarProps = {
  newsItems: NewsItem[];
  sponsorKeys: string[];
};

export function RightSidebar({ newsItems, sponsorKeys }: RightSidebarProps) {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box
      component="aside"
      sx={{
        width: { xs: "100%", lg: RIGHT_DRAWER_WIDTH },
        flexShrink: 0,
        order: { xs: 2, lg: 3 },
      }}
    >
      <Stack spacing={2}>
        <Paper
          elevation={0}
          sx={(theme) => ({
            borderRadius: theme.custom.radius.panel,
            overflow: "hidden",
            bgcolor: alpha(theme.palette.background.paper, 0.95),
            boxShadow: theme.custom.shadow.panel,
          })}
        >
          <Box
            sx={(theme) => ({
              p: { xs: 2, md: 2.5 },
              background: `linear-gradient(180deg, ${theme.custom.surface.muted} 0%, ${alpha(
                theme.palette.primary.light,
                0.12
              )} 100%)`,
            })}
          >
            <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
              {t("layout.news.title")}
            </Typography>
          </Box>

          <Stack
            spacing={1.2}
            sx={{
              p: 1.5,
              height: { xs: 220, sm: 240, md: 260, lg: 280 },
              overflowY: "auto",
              overscrollBehavior: "contain",
              scrollbarGutter: "stable",
              pr: 0.5,
            }}
          >
            {newsItems.map((item, index) => (
              <Paper
                key={item.titleKey}
                elevation={0}
                sx={(theme) => ({
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  borderRadius: theme.custom.radius.card,
                  bgcolor: theme.palette.background.paper,
                  boxShadow: theme.custom.shadow.card,
                  transition: "0.2s ease",
                  cursor: "pointer",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: theme.custom.shadow.panel,
                  },
                })}
              >
                {item.hasVisual ? (
                  <Box
                    sx={{
                      minHeight: 74,
                      px: 1.4,
                      py: 1,
                      display: "flex",
                      alignItems: "flex-end",
                      background:
                        index % 2 === 0
                          ? theme.custom.gradient.brand
                          : `linear-gradient(135deg, ${theme.palette.secondary.main} 0%, ${theme.palette.primary.light} 100%)`,
                    }}
                  >
                    <Typography
                      sx={(theme) => ({
                        fontSize: 11,
                        fontWeight: 700,
                        color: theme.palette.primary.contrastText,
                        bgcolor: alpha(theme.palette.background.paper, 0.18),
                        px: 1,
                        py: 0.5,
                        borderRadius: theme.custom.radius.pill,
                      })}
                    >
                      {t(item.typeKey)}
                    </Typography>
                  </Box>
                ) : null}

                <Box sx={{ p: { xs: 1.35, md: 1.5 } }}>
                  {!item.hasVisual ? (
                    <Typography
                      sx={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "secondary.main",
                        mb: 0.6,
                      }}
                    >
                      {t(item.typeKey)}
                    </Typography>
                  ) : null}
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: 13, md: 13.5 },
                      color: "text.secondary",
                      lineHeight: 1.75,
                    }}
                  >
                    {t(item.titleKey)}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      mt: 0.75,
                      color: "text.secondary",
                      fontWeight: 600,
                    }}
                  >
                    {t(item.dateKey)}
                  </Typography>
                </Box>
              </Paper>
            ))}
          </Stack>
        </Paper>

        <Paper
          elevation={0}
          sx={(theme) => ({
            borderRadius: theme.custom.radius.panel,
            overflow: "hidden",
            bgcolor: alpha(theme.palette.background.paper, 0.95),
            boxShadow: theme.custom.shadow.panel,
          })}
        >
          <Box
            sx={(theme) => ({
              p: { xs: 2, md: 2.5 },
              background: `linear-gradient(180deg, ${theme.custom.surface.muted} 0%, ${alpha(
                theme.palette.primary.light,
                0.12
              )} 100%)`,
            })}
          >
            <Typography sx={{ fontWeight: 700, color: "text.primary" }}>
              {t("layout.notice.title")}
            </Typography>
          </Box>

          <Stack spacing={1.2} sx={{ p: 1.5 }}>
            {sponsorKeys.map((itemKey) => (
              <Paper
                key={itemKey}
                elevation={0}
                sx={(theme) => ({
                  p: 1.5,
                  borderRadius: theme.custom.radius.control,
                  bgcolor: theme.custom.surface.muted,
                  boxShadow: theme.custom.shadow.soft,
                  border: "1px solid",
                  borderColor: theme.custom.border.subtle,
                })}
              >
                <Typography
                  variant="body2"
                  sx={{ lineHeight: 1.9, color: "text.secondary" }}
                >
                  • {t(itemKey)}
                </Typography>
              </Paper>
            ))}
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}
