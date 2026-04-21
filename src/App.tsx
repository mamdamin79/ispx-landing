import { alpha, Box, CssBaseline, Stack } from "@mui/material";
import {
  Header,
  Hero,
  LeftSidebar,
  MainContent,
  PageShell,
  RightSidebar,
  StatsGrid,
} from "./components";
import { navItems, quickLinks, sideMenu, stats } from "./data";

export function App() {
  return (
    <>
      <CssBaseline />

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
          <Stack spacing={2.5}>
            <Hero />
            <StatsGrid items={stats} />
            <MainContent />
          </Stack>
        </PageShell>
      </Box>
    </>
  );
}
