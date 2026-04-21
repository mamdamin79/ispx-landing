import { alpha, Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { navItems, newsItems, sideMenu, sponsorKeys } from "../../data";
import { getDirection } from "../../i18n/config";
import { useCurrentLanguage } from "../../i18n/hooks";
import { Header } from "./Header";
import { LeftSidebar } from "./LeftSidebar";
import { PageShell } from "./PageShell";
import { RightSidebar } from "./RightSidebar";

export function AppLayout() {
  const { t } = useTranslation();
  const language = useCurrentLanguage();

  return (
    <Box
      dir={getDirection(language)}
      sx={{
        minHeight: "100vh",
        background: `
          radial-gradient(circle at top right, ${alpha(
            "#1d4ed8",
            0.08
          )}, transparent 22%),
          linear-gradient(180deg, #f4f7fb 0%, #eef3f8 100%)
        `,
      }}
    >
      <Header navItems={navItems} />
      <PageShell
        leftSidebar={<LeftSidebar items={sideMenu.map((item) => t(item))} />}
        rightSidebar={
          <RightSidebar newsItems={newsItems} sponsorKeys={sponsorKeys} />
        }
      >
        <Outlet />
      </PageShell>
    </Box>
  );
}
