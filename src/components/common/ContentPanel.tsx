import { alpha, Box, Paper, Typography } from "@mui/material";
import type { ReactNode } from "react";

type ContentPanelProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export function ContentPanel({
  title,
  description,
  children,
}: ContentPanelProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: { xs: 4, md: 5 },
        overflow: "hidden",
        bgcolor: alpha("#ffffff", 0.96),
        boxShadow: "0 20px 44px rgba(15, 23, 42, 0.08)",
      }}
    >
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: { xs: 1.8, md: 2.2 },
          background: "linear-gradient(180deg, #f8fbff 0%, #eef4fa 100%)",
        }}
      >
        <Typography sx={{ fontWeight: 800, color: "#16324f" }}>
          {title}
        </Typography>
      </Box>

      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Typography
          variant="body1"
          sx={{ color: "text.secondary", lineHeight: 2, mb: 2.5 }}
        >
          {description}
        </Typography>
        {children}
      </Box>
    </Paper>
  );
}
