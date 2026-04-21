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
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              bgcolor: alpha("#ffffff", 0.95),
              boxShadow: "0 16px 32px rgba(15, 23, 42, 0.08)",
              border: "1px solid",
              borderColor: alpha("#16324f", 0.08),
              "&::before": { display: "none" },
            }}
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
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha("#e6f0fa", 0.95),
                    color: "#16324f",
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    border: "1px solid",
                    borderColor: alpha("#16324f", 0.08),
                  }}
                >
                  +
                </Box>
              }
            >
              <Typography
                sx={{ fontWeight: 800, color: "#16324f", lineHeight: 1.9 }}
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
                sx={{
                  p: 1.6,
                  borderRadius: 3,
                  bgcolor: alpha("#f8fbff", 0.95),
                  border: "1px solid",
                  borderColor: alpha("#0f172a", 0.06),
                }}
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
