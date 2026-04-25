import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import {
  AppBar,
  alpha,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Stack,
  Toolbar,
  Tooltip,
  useMediaQuery,
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, useLocation } from "react-router-dom";
import type { NavItem } from "../../data";
import type { AppColorMode } from "../../i18n/config";
import { buildLocalizedPath, stripLanguagePrefix } from "../../i18n/config";
import { useCurrentLanguage, useLocalizedPath } from "../../i18n/hooks";

const LEFT_DRAWER_WIDTH = 250;

type HeaderProps = {
  navItems: NavItem[];
  mode: AppColorMode;
  onToggleMode: () => void;
};

export function Header({ navItems, mode, onToggleMode }: HeaderProps) {
  const { t } = useTranslation();
  const currentLanguage = useCurrentLanguage();
  const toLocalizedPath = useLocalizedPath();
  const location = useLocation();
  const isMobileNav = useMediaQuery("(max-width:767px)");
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const nextLanguage = currentLanguage === "fa" ? "en" : "fa";
  const currentPathWithoutLanguage = stripLanguagePrefix(location.pathname);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={(theme) => ({
        bgcolor: alpha(theme.palette.background.paper, 0.86),
        color: theme.palette.text.primary,
        backdropFilter: "blur(14px)",
        boxShadow: theme.custom.shadow.card,
      })}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 128, sm: 112, lg: 96 },
          px: { xs: 2, md: 3 },
          py: { xs: 1.5, sm: 2 },
          gap: { xs: 1.5, lg: 2 },
          rowGap: { xs: 1.25, sm: 1.4, lg: 0 },
          flexWrap: { xs: "nowrap", sm: "wrap", lg: "nowrap" },
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          justifyContent: { xs: "space-between", sm: "space-between" },
        }}
      >
        <Paper
          component={NavLink}
          to={toLocalizedPath("/")}
          elevation={0}
          sx={(theme) => ({
            width: { xs: "100%", sm: LEFT_DRAWER_WIDTH },
            maxWidth: { sm: LEFT_DRAWER_WIDTH },
            height: { xs: 52, sm: 56, md: 58 },
            px: 2,
            borderRadius: 3.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: theme.custom.gradient.brand,
            color: theme.palette.primary.contrastText,
            fontWeight: 700,
            letterSpacing: 0.3,
            flexShrink: 0,
            boxShadow: theme.custom.shadow.brandPanel,
            order: { xs: 1, sm: 1 },
            textDecoration: "none",
            transition: "transform 160ms ease, box-shadow 160ms ease",
            "&:hover": {
              transform: "translateY(-1px)",
              boxShadow: theme.custom.shadow.brandPanel,
            },
          })}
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
            flex: { lg: 1 },
            minWidth: 0,
            width: "100%",
            display: isMobileNav ? "none" : "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            order: { xs: 3, sm: 3, lg: 2 },
            flexBasis: { sm: "100%", lg: "auto" },
            mt: { sm: 0.2, lg: 0 },
          }}
        >
          <Stack
            direction="row"
            spacing={{ xs: 0.8, sm: 1 }}
            useFlexGap
            sx={{
              width: "100%",
              maxWidth: { xs: "100%", lg: 760 },
              px: { xs: 0.3, sm: 0.5, lg: 0 },
              flexWrap: { xs: "nowrap", lg: "wrap" },
              overflowX: { xs: "auto", lg: "visible" },
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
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
                sx={(theme) => ({
                  minWidth: 0,
                  borderRadius: 999,
                  px: { xs: 1.45, sm: 1.8, lg: 2.2 },
                  py: { xs: 0.7, sm: 0.9 },
                  fontWeight: 600,
                  fontSize: { xs: "0.7rem", sm: "0.78rem", lg: "0.82rem" },
                  whiteSpace: "nowrap",
                  color: theme.palette.text.secondary,
                  bgcolor: alpha(theme.palette.background.paper, 0.72),
                  boxShadow: theme.custom.shadow.soft,
                  "&:hover": {
                    bgcolor: theme.palette.background.paper,
                    boxShadow: theme.custom.shadow.card,
                  },
                  "&.active": {
                    color: theme.palette.primary.contrastText,
                    bgcolor: theme.palette.primary.main,
                    boxShadow: theme.custom.shadow.brandSoft,
                  },
                })}
              >
                {t(item.labelKey)}
              </Button>
            ))}
          </Stack>
        </Box>

        <Box
          sx={{
            width: { xs: "100%", sm: "auto", lg: LEFT_DRAWER_WIDTH },
            display: "flex",
            justifyContent: { xs: "stretch", sm: "flex-end", lg: "center" },
            flexShrink: 0,
            order: { xs: 2, sm: 2, lg: 3 },
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{
              width: { xs: "100%", sm: "auto", lg: "100%" },
              justifyContent: { xs: "stretch", sm: "flex-end", lg: "flex-end" },
              alignItems: "center",
              gap: 1,
            }}
          >
            <Tooltip title={t("header.toggleTheme")}>
              <IconButton
                onClick={onToggleMode}
                sx={(theme) => ({
                  width: { xs: 44, sm: 46, md: 48 },
                  height: { xs: 44, sm: 46, md: 48 },
                  borderRadius: theme.custom.radius.pill,
                  border: "1.5px solid",
                  borderColor: alpha(theme.palette.primary.main, 0.22),
                  bgcolor: alpha(theme.palette.background.paper, 0.7),
                  color: theme.palette.primary.main,
                  boxShadow: theme.custom.shadow.soft,
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    bgcolor: theme.palette.background.paper,
                  },
                })}
                aria-label={t("header.toggleTheme")}
              >
                {mode === "dark" ? (
                  <LightModeRoundedIcon fontSize="small" />
                ) : (
                  <DarkModeRoundedIcon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
            <Button
              component={NavLink}
              to={toLocalizedPath("/auth/login")}
              variant="contained"
              sx={(theme) => ({
                flex: { xs: 1, sm: "0 1 auto" },
                minWidth: { xs: 0, sm: 122, md: 132 },
                height: { xs: 44, sm: 46, md: 48 },
                px: { xs: 2.2, sm: 2.8, md: 3.2 },
                borderRadius: 999,
                bgcolor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                fontWeight: 700,
                fontSize: { xs: "0.82rem", sm: "0.86rem" },
                lineHeight: 1,
                whiteSpace: "nowrap",
                boxShadow: theme.custom.shadow.brandPanel,
                "&:hover": {
                  bgcolor: theme.palette.primary.dark,
                  boxShadow: theme.custom.shadow.brandPanel,
                },
              })}
            >
              {t("header.login")}
            </Button>
            {isMobileNav ? (
              <Tooltip title={t("layout.leftSidebar.title")}>
                <IconButton
                  onClick={() => setMobileNavOpen(true)}
                  sx={(theme) => ({
                    width: { xs: 44, sm: 46, md: 48 },
                    height: { xs: 44, sm: 46, md: 48 },
                    borderRadius: theme.custom.radius.pill,
                    border: "1.5px solid",
                    borderColor: alpha(theme.palette.primary.main, 0.22),
                    bgcolor: alpha(theme.palette.background.paper, 0.7),
                    color: theme.palette.primary.main,
                    boxShadow: theme.custom.shadow.soft,
                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                      bgcolor: theme.palette.background.paper,
                    },
                  })}
                  aria-label={t("layout.leftSidebar.title")}
                >
                  <MenuRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            ) : null}
            {!isMobileNav ? (
              <Button
                component={NavLink}
                to={buildLocalizedPath(
                  nextLanguage,
                  currentPathWithoutLanguage
                )}
                variant="outlined"
                sx={(theme) => ({
                  minWidth: { xs: 68, sm: 72, md: 76 },
                  height: { xs: 44, sm: 46, md: 48 },
                  px: { xs: 1.6, sm: 1.8 },
                  borderRadius: 999,
                  borderWidth: 1.5,
                  borderColor: alpha(theme.palette.primary.main, 0.22),
                  bgcolor: alpha(theme.palette.background.paper, 0.7),
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  fontSize: { xs: "0.8rem", sm: "0.84rem" },
                  lineHeight: 1,
                  boxShadow: theme.custom.shadow.soft,
                  "&:hover": {
                    borderWidth: 1.5,
                    borderColor: theme.palette.primary.main,
                    bgcolor: theme.palette.background.paper,
                  },
                })}
              >
                {nextLanguage === "fa" ? t("language.fa") : t("language.en")}
              </Button>
            ) : null}
          </Stack>
        </Box>
      </Toolbar>
      <Drawer
        anchor={currentLanguage === "fa" ? "right" : "left"}
        open={isMobileNav && isMobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      >
        <Box
          sx={(theme) => ({
            width: 280,
            p: 1.2,
            bgcolor: theme.palette.background.default,
            minHeight: "100%",
          })}
        >
          <List sx={{ p: 0 }}>
            {navItems.map((item) => {
              const currentPath = stripLanguagePrefix(location.pathname);
              const isActive =
                item.path === "/"
                  ? currentPath === "/"
                  : currentPath === item.path ||
                    currentPath.startsWith(`${item.path}/`);

              return (
                <ListItemButton
                  key={item.path}
                  component={NavLink}
                  to={toLocalizedPath(item.path)}
                  onClick={() => setMobileNavOpen(false)}
                  sx={(theme) => ({
                    borderRadius: theme.custom.radius.control,
                    mb: 0.6,
                    bgcolor: isActive
                      ? alpha(theme.palette.primary.main, 0.14)
                      : "transparent",
                    color: isActive
                      ? theme.palette.primary.main
                      : theme.palette.text.primary,
                    "& .MuiListItemText-primary": {
                      fontWeight: isActive ? 700 : 500,
                    },
                  })}
                >
                  <ListItemText primary={t(item.labelKey)} />
                </ListItemButton>
              );
            })}
          </List>
          <Stack direction="row" spacing={1} sx={{ mt: 1.2 }}>
            <Button
              component={NavLink}
              to={buildLocalizedPath(nextLanguage, currentPathWithoutLanguage)}
              variant="outlined"
              onClick={() => setMobileNavOpen(false)}
              sx={(theme) => ({
                flex: 1,
                minHeight: 42,
                borderRadius: theme.custom.radius.pill,
                borderColor: alpha(theme.palette.primary.main, 0.22),
                color: theme.palette.primary.main,
              })}
            >
              {nextLanguage === "fa" ? t("language.fa") : t("language.en")}
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  );
}
