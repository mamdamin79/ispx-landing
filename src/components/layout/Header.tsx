import {
  AppBar,
  alpha,
  Box,
  Button,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import type { NavItem } from "../../data";

const LEFT_DRAWER_WIDTH = 250;
const RIGHT_DRAWER_WIDTH = 300;

type HeaderProps = {
  navItems: NavItem[];
};

export function Header({ navItems }: HeaderProps) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: alpha("#ffffff", 0.86),
        color: "#0f172a",
        backdropFilter: "blur(14px)",
        boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 128, sm: 112, md: 96 },
          px: { xs: 2, md: 3 },
          py: { xs: 1.5, sm: 2 },
          gap: { xs: 1.5, md: 2 },
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: { xs: "100%", md: RIGHT_DRAWER_WIDTH },
            maxWidth: { md: RIGHT_DRAWER_WIDTH },
            height: { xs: 52, sm: 56, md: 58 },
            px: 2.5,
            borderRadius: 3.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #163a63 0%, #21558f 100%)",
            color: "#fff",
            fontWeight: 800,
            letterSpacing: 0.3,
            flexShrink: 0,
            boxShadow: "0 18px 36px rgba(22, 58, 99, 0.24)",
            order: { xs: 1, md: 1 },
          }}
        >
          نشان سامانه
        </Paper>

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            order: { xs: 3, md: 2 },
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: "#16324f",
              mb: { xs: 1, md: 1.5 },
              px: { xs: 1, sm: 2 },
              textAlign: "center",
              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.25rem" },
              lineHeight: 1.7,
            }}
          >
            برنامه توسعه نظام مبادلات پیمانکاری فرعی ایران
          </Typography>

          <Stack
            direction="row"
            spacing={{ xs: 0.8, sm: 1 }}
            useFlexGap
            flexWrap="wrap"
            justifyContent="center"
            alignItems="center"
            sx={{ width: "100%", maxWidth: 760 }}
          >
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === "/"}
                size="small"
                sx={{
                  minWidth: 0,
                  borderRadius: 999,
                  px: { xs: 1.6, sm: 2.2 },
                  py: { xs: 0.7, sm: 0.9 },
                  fontWeight: 700,
                  fontSize: { xs: "0.72rem", sm: "0.82rem" },
                  color: "#334155",
                  bgcolor: alpha("#ffffff", 0.72),
                  boxShadow: "0 8px 22px rgba(15, 23, 42, 0.06)",
                  "&:hover": {
                    bgcolor: "#ffffff",
                    boxShadow: "0 12px 26px rgba(15, 23, 42, 0.08)",
                  },
                  "&.active": {
                    color: "#fff",
                    bgcolor: "#163a63",
                    boxShadow: "0 12px 26px rgba(22, 58, 99, 0.20)",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
        </Box>

        <Box
          sx={{
            width: { xs: "100%", md: LEFT_DRAWER_WIDTH },
            display: "flex",
            justifyContent: "center",
            flexShrink: 0,
            order: { xs: 2, md: 3 },
          }}
        >
          <Button
            component={NavLink}
            to="/auth/login"
            variant="contained"
            sx={{
              width: { xs: "100%", sm: "auto" },
              minWidth: { sm: 160 },
              height: { xs: 52, sm: 56, md: 58 },
              px: 4,
              borderRadius: 999,
              bgcolor: "#163a63",
              color: "#fff",
              fontWeight: 800,
              boxShadow: "0 16px 32px rgba(22, 58, 99, 0.22)",
              "&:hover": {
                bgcolor: "#112f4f",
                boxShadow: "0 18px 36px rgba(22, 58, 99, 0.26)",
              },
            }}
          >
            ورود
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
