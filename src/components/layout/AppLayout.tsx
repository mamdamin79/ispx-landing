import { alpha, Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { navItems, quickLinks, sideMenu } from "../../data";
import { Header } from "./Header";
import { LeftSidebar } from "./LeftSidebar";
import { PageShell } from "./PageShell";
import { RightSidebar } from "./RightSidebar";

export function AppLayout() {
  return (
    <Box
      dir="rtl"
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
        leftSidebar={<LeftSidebar items={sideMenu} />}
        rightSidebar={<RightSidebar links={quickLinks} />}
      >
        <Outlet />
      </PageShell>
    </Box>
  );
}
