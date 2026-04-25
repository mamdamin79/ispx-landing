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
        sx={(theme) => ({
          borderRadius: theme.custom.radius.panel,
          overflow: "hidden",
          bgcolor: alpha(theme.palette.background.paper, 0.95),
          boxShadow: theme.custom.shadow.panel,
        })}
      >
        <Box
          sx={(theme) => ({
            p: { xs: 2, md: 2.5 },
            background: `linear-gradient(180deg, ${theme.custom.surface.muted} 0%, ${alpha(
              theme.palette.primary.light,
              0.12
            )} 100%)`,
            color: theme.palette.primary.contrastText,
          })}
        >
          <Typography sx={{ fontWeight: 700, mb: 0.5, color: "text.primary" }}>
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
                sx={(theme) => ({
                  justifyContent: "flex-start",
                  borderRadius: theme.custom.radius.control,
                  py: { xs: 1.15, md: 1.3 },
                  px: 1.8,
                  fontWeight: 600,
                  color: isActive
                    ? theme.palette.primary.contrastText
                    : theme.palette.text.secondary,
                  bgcolor: isActive
                    ? theme.palette.primary.main
                    : theme.palette.background.paper,
                  boxShadow: isActive
                    ? theme.custom.shadow.brandSoft
                    : theme.custom.shadow.soft,
                  "&:hover": {
                    bgcolor: isActive
                      ? theme.palette.primary.dark
                      : theme.custom.surface.muted,
                    boxShadow: isActive
                      ? theme.custom.shadow.brandPanel
                      : theme.custom.shadow.card,
                  },
                })}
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
