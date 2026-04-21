import { alpha, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { StatItem } from "../../data/siteData";

type StatsGridProps = {
  items: StatItem[];
};

export function StatsGrid({ items }: StatsGridProps) {
  const { t } = useTranslation();

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
      {items.map((item) => (
        <Paper
          key={item.labelKey}
          elevation={0}
          sx={{
            flex: 1,
            p: { xs: 2, md: 2.5 },
            borderRadius: 4,
            bgcolor: alpha("#ffffff", 0.96),
            boxShadow: "0 16px 34px rgba(15, 23, 42, 0.08)",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: 26, md: 30 },
              fontWeight: 900,
              color: "#163a63",
              mb: 0.5,
            }}
          >
            {item.value}
          </Typography>
          <Typography color="text.secondary">{t(item.labelKey)}</Typography>
        </Paper>
      ))}
    </Stack>
  );
}
