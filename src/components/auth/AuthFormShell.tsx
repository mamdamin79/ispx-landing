import { Box, Divider, Link, Typography } from "@mui/material";
import type { ReactNode } from "react";

type AuthFormShellProps = {
  title: string;
  description: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function AuthFormShell({
  title,
  description,
  footer,
  children,
}: AuthFormShellProps) {
  return (
    <Box>
      <Typography
        variant="h5"
        sx={{
          color: "text.primary",
          fontSize: { xs: "1.3rem", md: "1.55rem" },
        }}
      >
        {title}
      </Typography>
      <Typography
        sx={{ color: "text.secondary", lineHeight: 2, mt: 1, mb: 2.5 }}
      >
        {description}
      </Typography>
      {children}
      {footer ? <Divider sx={{ my: 2.5 }} /> : null}
      {footer}
    </Box>
  );
}

export { Link as AuthTextLink };
