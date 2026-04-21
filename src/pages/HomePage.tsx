import { Stack } from "@mui/material";
import { Hero, MainContent, StatsGrid } from "../components";
import { stats } from "../data";

export function HomePage() {
  return (
    <Stack spacing={2.5}>
      <Hero />
      <StatsGrid items={stats} />
      <MainContent />
    </Stack>
  );
}
