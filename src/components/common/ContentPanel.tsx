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
      sx={(theme) => ({
        borderRadius: theme.custom.radius.panel,
        overflow: "hidden",
        bgcolor: alpha(theme.palette.background.paper, 0.96),
        boxShadow: theme.custom.shadow.panel,
      })}
    >
      <Box
        sx={(theme) => ({
          px: { xs: 2, md: 3 },
          py: { xs: 1.8, md: 2.2 },
          background: `linear-gradient(180deg, ${theme.custom.surface.muted} 0%, ${alpha(
            theme.palette.primary.light,
            0.12
          )} 100%)`,
        })}
      >
        <Typography
          sx={(theme) => ({
            fontWeight: 700,
            color: theme.custom.text.heading,
          })}
        >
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
