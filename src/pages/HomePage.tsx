import { Stack } from "@mui/material";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Hero, MainContent } from "../components";
import { homeSections } from "../data";

export function HomePage() {
  const [searchParams] = useSearchParams();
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

  return (
    <Stack spacing={2.5}>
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
