import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel } from "../components/common";

const contactOrganizations = ["isipo", "iccima", "ispxSecretariat"] as const;

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5}>
      <ContentPanel title={t("contact.panelTitle")}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, minmax(0, 1fr))",
              lg: "1fr",
            },
            gap: 2,
          }}
        >
          {contactOrganizations.map((orgId) => (
            <Paper
              key={orgId}
              elevation={0}
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                bgcolor: alpha("#ffffff", 0.95),
                boxShadow: "0 16px 32px rgba(15, 23, 42, 0.08)",
              }}
            >
              <Box
                sx={{
                  px: { xs: 2, md: 2.4 },
                  py: 1.35,
                  bgcolor: alpha("#e6f0fa", 0.9),
                  borderBottom: "1px solid",
                  borderColor: alpha("#16324f", 0.08),
                }}
              >
                <Typography
                  sx={{ fontWeight: 800, color: "#16324f", lineHeight: 1.7 }}
                >
                  {t(`contact.org.${orgId}.name`)}
                </Typography>
              </Box>

              <Stack spacing={1.1} sx={{ p: { xs: 2, md: 2.4 } }}>
                {[
                  ["contact.field.address", `contact.org.${orgId}.address`],
                  [
                    "contact.field.postalCode",
                    `contact.org.${orgId}.postalCode`,
                  ],
                  ["contact.field.phone", `contact.org.${orgId}.phone`],
                  ["contact.field.fax", `contact.org.${orgId}.fax`],
                  ["contact.field.email", `contact.org.${orgId}.email`],
                ].map(([labelKey, valueKey]) => (
                  <Box
                    key={labelKey}
                    sx={{
                      p: 1.15,
                      borderRadius: 2.5,
                      bgcolor: alpha("#f8fbff", 0.95),
                      border: "1px solid",
                      borderColor: alpha("#0f172a", 0.06),
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        display: "inline-block",
                        minWidth: { xs: 96, sm: 112 },
                        color: "#16324f",
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        mr: 0.8,
                      }}
                    >
                      {t(labelKey)}:
                    </Typography>
                    <Typography
                      component="span"
                      variant="body2"
                      sx={{ color: "text.secondary", lineHeight: 1.9 }}
                    >
                      {t(valueKey)}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
