import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const RIGHT_DRAWER_WIDTH = 300;

type RightSidebarProps = {
  links: string[];
};

export function RightSidebar({ links }: RightSidebarProps) {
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
              {t("layout.rightSidebar.title")}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", mt: 0.5 }}
            >
              {t("layout.rightSidebar.subtitle")}
            </Typography>
          </Box>

          <Stack
            spacing={1.2}
            sx={{
              p: 1.5,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: "1fr",
              },
            }}
          >
            {links.map((item) => (
              <Paper
                key={item}
                elevation={0}
                sx={{
                  p: { xs: 1.5, md: 1.8 },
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
                <Typography
                  sx={{
                    fontWeight: 700,
                    color: "#334155",
                    textAlign: "center",
                  }}
                >
                  {item}
                </Typography>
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
          <Typography sx={{ fontWeight: 800, color: "#16324f", mb: 1 }}>
            {t("layout.notice.title")}
          </Typography>
          <Typography
            variant="body2"
            sx={{ lineHeight: 2, color: "text.secondary" }}
          >
            {t("layout.notice.body")}
          </Typography>
        </Paper>
      </Stack>
    </Box>
  );
}
