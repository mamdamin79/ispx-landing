import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  alpha,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import type { TFunction } from "i18next";

export type FaqItem = {
  questionKey: string;
  answerKey: string;
};

type FaqAccordionListProps = {
  items: FaqItem[];
  t: TFunction;
};

export function FaqAccordionList({ items, t }: FaqAccordionListProps) {
  return (
    <Stack spacing={1.5}>
      {items.map((item, index) => {
        const panelId = `faq-panel-${index + 1}`;

        return (
          <Accordion
            key={item.questionKey}
            disableGutters
            elevation={0}
            sx={(theme) => ({
              borderRadius: theme.custom.radius.card,
              overflow: "hidden",
              bgcolor: alpha(theme.palette.background.paper, 0.95),
              boxShadow: theme.custom.shadow.panel,
              border: "1px solid",
              borderColor: theme.custom.border.subtle,
              "&::before": { display: "none" },
            })}
          >
            <AccordionSummary
              aria-controls={`${panelId}-content`}
              id={`${panelId}-header`}
              sx={{
                px: { xs: 2, md: 2.5 },
                py: 0.5,
                minHeight: 76,
                "& .MuiAccordionSummary-content": {
                  my: 1.2,
                },
                "&.Mui-expanded": {
                  minHeight: 76,
                },
                "&.Mui-expanded .MuiAccordionSummary-content": {
                  my: 1.2,
                },
              }}
              expandIcon={
                <Box
                  sx={(theme) => ({
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha(theme.palette.primary.light, 0.14),
                    color: theme.custom.text.heading,
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    border: "1px solid",
                    borderColor: theme.custom.border.subtle,
                  })}
                >
                  +
                </Box>
              }
            >
              <Typography
                sx={(theme) => ({
                  fontWeight: 700,
                  color: theme.custom.text.heading,
                  lineHeight: 1.9,
                })}
              >
                {t(item.questionKey)}
              </Typography>
            </AccordionSummary>

            <AccordionDetails
              sx={{
                px: { xs: 2, md: 2.5 },
                pb: { xs: 2, md: 2.4 },
                pt: 0,
              }}
            >
              <Box
                sx={(theme) => ({
                  p: 1.6,
                  borderRadius: theme.custom.radius.control,
                  bgcolor: theme.custom.surface.muted,
                  border: "1px solid",
                  borderColor: alpha(theme.palette.text.primary, 0.06),
                })}
              >
                <Typography sx={{ color: "text.secondary", lineHeight: 2 }}>
                  {t(item.answerKey)}
                </Typography>
              </Box>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Stack>
  );
}
