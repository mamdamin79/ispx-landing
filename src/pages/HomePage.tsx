import { alpha, Box, Button, Paper, Stack, useMediaQuery } from "@mui/material";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Hero, MainContent } from "../components";
import { homeSections } from "../data";

export function HomePage() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isUnder1200 = useMediaQuery("(max-width:1199px)");
  const sectionParam = searchParams.get("section");

  const activeSection = useMemo(() => {
    const fallback = homeSections[0];
    if (!sectionParam) {
      return fallback;
    }
    return (
      homeSections.find((section) => section.id === sectionParam) ?? fallback
    );
  }, [sectionParam]);

  const handleSelectSection = (sectionId: string) => {
    const params = new URLSearchParams(location.search);
    params.set("section", sectionId);
    navigate(
      {
        pathname: location.pathname,
        search: params.toString(),
      },
      { replace: true }
    );

    window.requestAnimationFrame(() => {
      const sectionElement = document.getElementById("home-section-content");
      if (!sectionElement) {
        return;
      }
      sectionElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <Stack spacing={2.5}>
      {isUnder1200 ? (
        <Paper
          elevation={0}
          sx={(theme) => ({
            p: 1,
            borderRadius: theme.custom.radius.panel,
            bgcolor: alpha(theme.palette.background.paper, 0.95),
            boxShadow: theme.custom.shadow.card,
          })}
        >
          <Box
            sx={{
              display: "flex",
              gap: 0.8,
              overflowX: "auto",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
            {homeSections.map((section) => {
              const isActive = section.id === activeSection.id;
              return (
                <Button
                  key={section.id}
                  onClick={() => handleSelectSection(section.id)}
                  sx={(theme) => ({
                    flexShrink: 0,
                    borderRadius: theme.custom.radius.pill,
                    px: 1.8,
                    py: 0.75,
                    whiteSpace: "nowrap",
                    fontSize: { xs: "0.72rem", sm: "0.78rem" },
                    fontWeight: 600,
                    color: isActive
                      ? theme.palette.primary.contrastText
                      : theme.palette.text.secondary,
                    bgcolor: isActive
                      ? theme.palette.primary.main
                      : theme.custom.surface.muted,
                    boxShadow: isActive
                      ? theme.custom.shadow.brandSoft
                      : theme.custom.shadow.soft,
                    "&:hover": {
                      bgcolor: isActive
                        ? theme.palette.primary.dark
                        : theme.palette.background.paper,
                    },
                  })}
                >
                  {t(section.labelKey)}
                </Button>
              );
            })}
          </Box>
        </Paper>
      ) : null}
      <Hero />
      <MainContent
        titleKey={activeSection.titleKey}
        descriptionKey={activeSection.descriptionKey}
        boxTitleKey={activeSection.boxTitleKey}
        boxDescriptionKey={activeSection.boxDescriptionKey}
      />
    </Stack>
  );
}
