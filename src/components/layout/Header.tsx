import {
  AppBar,
  alpha,
  Box,
  Button,
  Paper,
  Stack,
  Toolbar,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { NavLink, useLocation } from "react-router-dom";
import type { NavItem } from "../../data";
import { buildLocalizedPath, stripLanguagePrefix } from "../../i18n/config";
import { useCurrentLanguage, useLocalizedPath } from "../../i18n/hooks";

const LEFT_DRAWER_WIDTH = 250;

type HeaderProps = {
  navItems: NavItem[];
};

export function Header({ navItems }: HeaderProps) {
  const { t } = useTranslation();
  const currentLanguage = useCurrentLanguage();
  const toLocalizedPath = useLocalizedPath();
  const location = useLocation();
  const nextLanguage = currentLanguage === "fa" ? "en" : "fa";
  const currentPathWithoutLanguage = stripLanguagePrefix(location.pathname);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: alpha("#ffffff", 0.86),
        color: "#0f172a",
        backdropFilter: "blur(14px)",
        boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 128, sm: 112, md: 96 },
          px: { xs: 2, md: 3 },
          py: { xs: 1.5, sm: 2 },
          gap: { xs: 1.5, md: 2 },
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Paper
          component={NavLink}
          to={toLocalizedPath("/")}
          elevation={0}
          sx={{
            width: { xs: "100%", md: LEFT_DRAWER_WIDTH },
            maxWidth: { md: LEFT_DRAWER_WIDTH },
            height: { xs: 52, sm: 56, md: 58 },
            px: 2,
            borderRadius: 3.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #163a63 0%, #21558f 100%)",
            color: "#fff",
            fontWeight: 800,
            letterSpacing: 0.3,
            flexShrink: 0,
            boxShadow: "0 18px 36px rgba(22, 58, 99, 0.24)",
            order: { xs: 1, md: 1 },
            textDecoration: "none",
            transition: "transform 160ms ease, box-shadow 160ms ease",
            "&:hover": {
              transform: "translateY(-1px)",
              boxShadow: "0 20px 40px rgba(22, 58, 99, 0.28)",
            },
          }}
        >
          <Box
            component="img"
            src="/images/DISPX.svg"
            alt={t("header.logo")}
            sx={{
              width: "100%",
              maxWidth: 190,
              height: "auto",
              maxHeight: { xs: 30, sm: 34, md: 36 },
              objectFit: "contain",
              display: "block",
            }}
          />
        </Paper>

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            order: { xs: 3, md: 2 },
          }}
        >
          <Stack
            direction="row"
            spacing={{ xs: 0.8, sm: 1 }}
            useFlexGap
            sx={{
              width: "100%",
              maxWidth: 760,
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={NavLink}
                to={toLocalizedPath(item.path)}
                end={item.path === "/"}
                size="small"
                sx={{
                  minWidth: 0,
                  borderRadius: 999,
                  px: { xs: 1.6, sm: 2.2 },
                  py: { xs: 0.7, sm: 0.9 },
                  fontWeight: 700,
                  fontSize: { xs: "0.72rem", sm: "0.82rem" },
                  color: "#334155",
                  bgcolor: alpha("#ffffff", 0.72),
                  boxShadow: "0 8px 22px rgba(15, 23, 42, 0.06)",
                  "&:hover": {
                    bgcolor: "#ffffff",
                    boxShadow: "0 12px 26px rgba(15, 23, 42, 0.08)",
                  },
                  "&.active": {
                    color: "#fff",
                    bgcolor: "#163a63",
                    boxShadow: "0 12px 26px rgba(22, 58, 99, 0.20)",
                  },
                }}
              >
                {t(item.labelKey)}
              </Button>
            ))}
          </Stack>
        </Box>

        <Box
          sx={{
            width: { xs: "100%", md: LEFT_DRAWER_WIDTH },
            display: "flex",
            justifyContent: { xs: "stretch", md: "center" },
            flexShrink: 0,
            order: { xs: 2, md: 3 },
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{
              width: "100%",
              justifyContent: { xs: "stretch", sm: "center", md: "flex-end" },
              alignItems: "center",
              gap: 1,
            }}
          >
            <Button
              component={NavLink}
              to={toLocalizedPath("/auth/login")}
              variant="contained"
              sx={{
                flex: { xs: 1, sm: "0 1 auto" },
                minWidth: { xs: 0, sm: 122, md: 132 },
                height: { xs: 44, sm: 46, md: 48 },
                px: { xs: 2.2, sm: 2.8, md: 3.2 },
                borderRadius: 999,
                bgcolor: "#163a63",
                color: "#fff",
                fontWeight: 800,
                fontSize: { xs: "0.82rem", sm: "0.86rem" },
                lineHeight: 1,
                whiteSpace: "nowrap",
                boxShadow: "0 16px 32px rgba(22, 58, 99, 0.22)",
                "&:hover": {
                  bgcolor: "#112f4f",
                  boxShadow: "0 18px 36px rgba(22, 58, 99, 0.26)",
                },
              }}
            >
              {t("header.login")}
            </Button>
            <Button
              component={NavLink}
              to={buildLocalizedPath(nextLanguage, currentPathWithoutLanguage)}
              variant="outlined"
              sx={{
                minWidth: { xs: 68, sm: 72, md: 76 },
                height: { xs: 44, sm: 46, md: 48 },
                px: { xs: 1.6, sm: 1.8 },
                borderRadius: 999,
                borderWidth: 1.5,
                borderColor: alpha("#163a63", 0.22),
                bgcolor: alpha("#ffffff", 0.7),
                color: "#163a63",
                fontWeight: 800,
                fontSize: { xs: "0.8rem", sm: "0.84rem" },
                lineHeight: 1,
                boxShadow: "0 8px 22px rgba(15, 23, 42, 0.06)",
                "&:hover": {
                  borderWidth: 1.5,
                  borderColor: "#163a63",
                  bgcolor: "#ffffff",
                },
              }}
            >
              {nextLanguage === "fa" ? t("language.fa") : t("language.en")}
            </Button>
          </Stack>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
