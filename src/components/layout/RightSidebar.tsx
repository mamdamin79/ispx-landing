import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { NewsItem } from "../../data";

const RIGHT_DRAWER_WIDTH = 300;

type RightSidebarProps = {
  newsItems: NewsItem[];
  sponsorKeys: string[];
};

export function RightSidebar({ newsItems, sponsorKeys }: RightSidebarProps) {
  const { t } = useTranslation();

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
          sx={{
            borderRadius: { xs: 4, md: 5 },
            overflow: "hidden",
            bgcolor: alpha("#ffffff", 0.95),
            boxShadow: "0 20px 45px rgba(15, 23, 42, 0.09)",
          }}
        >
          <Box
            sx={{
              p: { xs: 2, md: 2.5 },
              background: "linear-gradient(180deg, #f8fbff 0%, #eef4fa 100%)",
            }}
          >
            <Typography sx={{ fontWeight: 800, color: "#16324f" }}>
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
                sx={{
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  borderRadius: 3,
                  bgcolor: "#ffffff",
                  boxShadow: "0 12px 26px rgba(15, 23, 42, 0.07)",
                  transition: "0.2s ease",
                  cursor: "pointer",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 18px 32px rgba(15, 23, 42, 0.10)",
                  },
                }}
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
                          ? "linear-gradient(135deg, #163a63 0%, #2563a6 100%)"
                          : "linear-gradient(135deg, #1f766e 0%, #14b8a6 100%)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 11,
                        fontWeight: 800,
                        color: "#fff",
                        bgcolor: alpha("#ffffff", 0.18),
                        px: 1,
                        py: 0.5,
                        borderRadius: 999,
                      }}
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
                        fontWeight: 800,
                        color: "#2563a6",
                        mb: 0.6,
                      }}
                    >
                      {t(item.typeKey)}
                    </Typography>
                  ) : null}
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: 13, md: 13.5 },
                      color: "#334155",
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
                      color: "#64748b",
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
          sx={{
            p: { xs: 2, md: 2.5 },
            borderRadius: { xs: 4, md: 5 },
            bgcolor: alpha("#ffffff", 0.95),
            boxShadow: "0 20px 44px rgba(15, 23, 42, 0.08)",
          }}
        >
          <Typography sx={{ fontWeight: 800, color: "#16324f", mb: 1.5 }}>
            {t("layout.notice.title")}
          </Typography>
          <Stack spacing={1.2}>
            {sponsorKeys.map((itemKey) => (
              <Paper
                key={itemKey}
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 3,
                  bgcolor: alpha("#f8fbff", 0.95),
                  boxShadow: "0 10px 22px rgba(15, 23, 42, 0.06)",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ lineHeight: 1.9, color: "#334155" }}
                >
                  {t(itemKey)}
                </Typography>
              </Paper>
            ))}
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}
