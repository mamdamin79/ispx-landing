import { alpha, Box, Button, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

const LEFT_DRAWER_WIDTH = 250;

type LeftSidebarItem = {
  id: string;
  label: string;
};

type LeftSidebarProps = {
  items: LeftSidebarItem[];
  activeItemId?: string;
  onSelectItem?: (itemId: string) => void;
};

export function LeftSidebar({
  items,
  activeItemId,
  onSelectItem,
}: LeftSidebarProps) {
  const { t } = useTranslation();

  return (
    <Box
      component="aside"
      sx={{
        width: { xs: "100%", lg: LEFT_DRAWER_WIDTH },
        flexShrink: 0,
        order: { xs: 3, lg: 1 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          borderRadius: { xs: 4, md: 5 },
          overflow: "hidden",
          bgcolor: alpha("#ffffff", 0.95),
          boxShadow: "0 20px 45px rgba(15, 23, 42, 0.09)",
        }}
      >
        <Box
          sx={{
            p: { xs: 2, md: 2.5 },
            background: "linear-gradient(180deg, #f8fbff 0%, #eef4fa 100%)",
            color: "#fff",
          }}
        >
          <Typography sx={{ fontWeight: 800, mb: 0.5, color: "#16324f" }}>
            {t("layout.leftSidebar.title")}
          </Typography>
        </Box>

        <Stack spacing={1.2} sx={{ p: 1.5 }}>
          {items.map((item, index) => {
            const isActive = activeItemId
              ? activeItemId === item.id
              : index === 0;

            return (
              <Button
                key={item.id}
                fullWidth
                variant={isActive ? "contained" : "text"}
                onClick={() => onSelectItem?.(item.id)}
                sx={{
                  justifyContent: "flex-start",
                  borderRadius: 3,
                  py: { xs: 1.15, md: 1.3 },
                  px: 1.8,
                  fontWeight: 700,
                  color: isActive ? "#fff" : "#334155",
                  bgcolor: isActive ? "#163a63" : "#ffffff",
                  boxShadow: isActive
                    ? "0 12px 28px rgba(22, 58, 99, 0.20)"
                    : "0 10px 24px rgba(15, 23, 42, 0.05)",
                  "&:hover": {
                    bgcolor: isActive ? "#112f4f" : "#f8fbff",
                    boxShadow: isActive
                      ? "0 14px 30px rgba(22, 58, 99, 0.24)"
                      : "0 12px 28px rgba(15, 23, 42, 0.07)",
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Stack>
      </Paper>
    </Box>
  );
}
