import { Box } from "@mui/material";
import type { ReactNode } from "react";

type PageShellProps = {
  leftSidebar?: ReactNode;
  rightSidebar: ReactNode;
  children: ReactNode;
};

export function PageShell({
  leftSidebar,
  rightSidebar,
  children,
}: PageShellProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", lg: "row" },
        gap: { xs: 2, md: 2.5 },
        p: { xs: 1.5, sm: 2, md: 2.5 },
      }}
    >
      {leftSidebar}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          order: { xs: 1, lg: 2 },
        }}
      >
        {children}
      </Box>
      {rightSidebar}
    </Box>
  );
}
