import { alpha, Box, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { homeSections, navItems, newsItems, sponsorKeys } from "../../data";
import type { AppColorMode } from "../../i18n/config";
import { getDirection, stripLanguagePrefix } from "../../i18n/config";
import { useCurrentLanguage } from "../../i18n/hooks";
import { Header } from "./Header";
import { LeftSidebar } from "./LeftSidebar";
import { PageShell } from "./PageShell";
import { RightSidebar } from "./RightSidebar";

type AppLayoutProps = {
  mode: AppColorMode;
  onToggleMode: () => void;
};

export function AppLayout({ mode, onToggleMode }: AppLayoutProps) {
  const { t } = useTranslation();
  const language = useCurrentLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const isUnder1200 = useMediaQuery("(max-width:1199px)");
  const isHomePage = stripLanguagePrefix(location.pathname) === "/";
  const sectionParam = new URLSearchParams(location.search).get("section");

  const activeHomeSectionId =
    homeSections.find((section) => section.id === sectionParam)?.id ??
    homeSections[0].id;

  const scrollToHomeSection = () => {
    window.requestAnimationFrame(() => {
      const sectionElement = document.getElementById("home-section-content");
      if (!sectionElement) {
        return;
      }
      sectionElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <Box
      dir={getDirection(language)}
      sx={(theme) => ({
        minHeight: "100vh",
        background: `
          radial-gradient(circle at top right, ${alpha(
            theme.palette.secondary.main,
            0.08
          )}, transparent 22%),
          linear-gradient(180deg, ${alpha(theme.palette.background.default, 0.72)} 0%, ${theme.palette.background.default} 100%)
        `,
      })}
    >
      <Header navItems={navItems} mode={mode} onToggleMode={onToggleMode} />
      <PageShell
        leftSidebar={
          isHomePage && !isUnder1200 ? (
            <LeftSidebar
              items={homeSections.map((section) => ({
                id: section.id,
                label: t(section.labelKey),
              }))}
              activeItemId={activeHomeSectionId}
              onSelectItem={(sectionId) => {
                const params = new URLSearchParams(location.search);
                params.set("section", sectionId);
                navigate(
                  {
                    pathname: location.pathname,
                    search: params.toString(),
                  },
                  { replace: true }
                );
                scrollToHomeSection();
              }}
            />
          ) : null
        }
        rightSidebar={
          <RightSidebar newsItems={newsItems} sponsorKeys={sponsorKeys} />
        }
      >
        <Outlet />
      </PageShell>
    </Box>
  );
}
