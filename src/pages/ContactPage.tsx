import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import LocalPhoneRoundedIcon from "@mui/icons-material/LocalPhoneRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import MarkunreadMailboxRoundedIcon from "@mui/icons-material/MarkunreadMailboxRounded";
import PrintRoundedIcon from "@mui/icons-material/PrintRounded";
import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel } from "../components/common";

const contactOrganizations = ["isipo", "iccima", "ispxSecretariat"] as const;
const contactFieldDefs = [
  {
    labelKey: "contact.field.address",
    valueKey: "address",
    icon: LocationOnRoundedIcon,
  },
  {
    labelKey: "contact.field.postalCode",
    valueKey: "postalCode",
    icon: MarkunreadMailboxRoundedIcon,
  },
  {
    labelKey: "contact.field.phone",
    valueKey: "phone",
    icon: LocalPhoneRoundedIcon,
  },
  {
    labelKey: "contact.field.fax",
    valueKey: "fax",
    icon: PrintRoundedIcon,
  },
  {
    labelKey: "contact.field.email",
    valueKey: "email",
    icon: EmailRoundedIcon,
  },
] as const;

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
            },
            gap: { xs: 1.5, sm: 2 },
          }}
        >
          {contactOrganizations.map((orgId) => (
            <Paper
              key={orgId}
              elevation={0}
              sx={(theme) => ({
                borderRadius: theme.custom.radius.card,
                overflow: "hidden",
                bgcolor: theme.custom.surface.soft,
                boxShadow: theme.custom.shadow.card,
                border: "1px solid",
                borderColor: theme.custom.border.subtle,
              })}
            >
              <Box
                sx={(theme) => ({
                  px: { xs: 1.8, sm: 2.2 },
                  py: 1.1,
                  bgcolor: alpha(theme.palette.primary.light, 0.14),
                  borderBottom: "1px solid",
                  borderColor: theme.custom.border.subtle,
                })}
              >
                <Typography
                  sx={(theme) => ({
                    fontWeight: 700,
                    color: theme.custom.text.heading,
                    lineHeight: 1.7,
                    fontSize: { xs: "0.95rem", sm: "1rem" },
                  })}
                >
                  {t(`contact.org.${orgId}.name`)}
                </Typography>
              </Box>

              <Stack spacing={1} sx={{ p: { xs: 1.55, sm: 2 } }}>
                {contactFieldDefs.map((field) => {
                  const FieldIcon = field.icon;
                  return (
                    <Box
                      key={field.labelKey}
                      sx={(theme) => ({
                        p: 1.1,
                        borderRadius: theme.custom.radius.control,
                        bgcolor: theme.custom.surface.muted,
                        border: "1px solid",
                        borderColor: alpha(theme.palette.text.primary, 0.06),
                      })}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.7,
                          mb: 0.25,
                        }}
                      >
                        <Box
                          sx={(theme) => ({
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            display: "grid",
                            placeItems: "center",
                            color: theme.palette.primary.main,
                            bgcolor: alpha(theme.palette.primary.light, 0.14),
                            border: "1px solid",
                            borderColor: theme.custom.border.subtle,
                            flexShrink: 0,
                          })}
                        >
                          <FieldIcon sx={{ fontSize: 14 }} />
                        </Box>
                        <Typography
                          component="span"
                          sx={(theme) => ({
                            color: theme.custom.text.heading,
                            fontWeight: 700,
                            fontSize: "0.8rem",
                            lineHeight: 1.6,
                          })}
                        >
                          {t(field.labelKey)}
                        </Typography>
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          lineHeight: 1.9,
                          pl: { xs: 0, sm: 3.9 },
                          wordBreak: "break-word",
                        }}
                      >
                        {t(`contact.org.${orgId}.${field.valueKey}`)}
                      </Typography>
                    </Box>
                  );
                })}
              </Stack>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
