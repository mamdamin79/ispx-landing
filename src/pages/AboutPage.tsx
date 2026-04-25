import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import CorporateFareRoundedIcon from "@mui/icons-material/CorporateFareRounded";
import GppGoodRoundedIcon from "@mui/icons-material/GppGoodRounded";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import TrackChangesRoundedIcon from "@mui/icons-material/TrackChangesRounded";
import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { ContentPanel } from "../components/common";
import {
  type AboutInfoSection,
  aboutEnterpriseAudienceKeys,
  aboutInfoSections,
  aboutObjectiveKeys,
} from "../data";

const sectionIconMap: Record<
  AboutInfoSection["icon"],
  typeof CorporateFareRoundedIcon
> = {
  organization: CorporateFareRoundedIcon,
  strategy: AccountTreeRoundedIcon,
  focus: InsightsRoundedIcon,
  audience: Groups2RoundedIcon,
};

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <Stack spacing={2.5}>
      <ContentPanel title={t("about.panelTitle")}>
        <Stack spacing={{ xs: 1.6, sm: 2 }}>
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
            {aboutInfoSections.map((section) => {
              const SectionIcon = sectionIconMap[section.icon];

              return (
                <Paper
                  key={section.key}
                  elevation={0}
                  sx={(theme) => ({
                    p: { xs: 1.65, sm: 2.1, md: 2.3 },
                    borderRadius: 3.5,
                    bgcolor: theme.custom.surface.soft,
                    boxShadow: theme.custom.shadow.card,
                  })}
                >
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{ mb: 0.8, columnGap: 1.1 }}
                  >
                    <Box
                      sx={(theme) => ({
                        width: 32,
                        height: 32,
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
                      <SectionIcon sx={{ fontSize: 20 }} />
                    </Box>
                    <Typography
                      sx={(theme) => ({
                        display: "flex",
                        alignItems: "center",
                        minHeight: 32,
                        fontWeight: 700,
                        color: theme.custom.text.heading,
                        marginInlineStart: "2px",
                        fontSize: { xs: "0.98rem", sm: "1.04rem" },
                        lineHeight: 1.65,
                      })}
                    >
                      {t(`${section.key}.title`)}
                    </Typography>
                  </Stack>
                  <Typography
                    sx={{
                      color: "text.secondary",
                      lineHeight: { xs: 1.9, sm: 2 },
                      fontSize: { xs: "0.9rem", sm: "0.95rem" },
                    }}
                  >
                    {t(`${section.key}.content`)}
                  </Typography>
                </Paper>
              );
            })}
          </Box>

          <Paper
            elevation={0}
            sx={(theme) => ({
              p: { xs: 1.7, sm: 2.2, md: 2.4 },
              borderRadius: 3.5,
              bgcolor: theme.custom.surface.soft,
              boxShadow: theme.custom.shadow.card,
            })}
          >
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1, columnGap: 1.1 }}
            >
              <Box
                sx={(theme) => ({
                  width: 32,
                  height: 32,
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
                <TrackChangesRoundedIcon sx={{ fontSize: 20 }} />
              </Box>
              <Typography
                sx={(theme) => ({
                  display: "flex",
                  alignItems: "center",
                  minHeight: 32,
                  fontWeight: 700,
                  color: theme.custom.text.heading,
                  marginInlineStart: "2px",
                  fontSize: { xs: "1rem", sm: "1.08rem" },
                })}
              >
                {t("about.section.3.title")}
              </Typography>
            </Stack>
            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: { xs: 1.9, sm: 2 },
                mb: 1.4,
                fontSize: { xs: "0.9rem", sm: "0.95rem" },
              }}
            >
              {t("about.section.3.content")}
            </Typography>
            <Stack spacing={{ xs: 0.8, sm: 1 }}>
              {aboutObjectiveKeys.map((itemKey) => (
                <Box
                  key={itemKey}
                  sx={(theme) => ({
                    p: { xs: 0.95, sm: 1.1 },
                    borderRadius: 2.5,
                    bgcolor: theme.custom.surface.muted,
                    border: "1px solid",
                    borderColor: alpha(theme.palette.text.primary, 0.06),
                  })}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      lineHeight: { xs: 1.8, sm: 1.9 },
                      fontSize: { xs: "0.88rem", sm: "0.93rem" },
                    }}
                  >
                    • {t(itemKey)}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>

          <Paper
            elevation={0}
            sx={(theme) => ({
              p: { xs: 1.7, sm: 2.2, md: 2.4 },
              borderRadius: 3.5,
              bgcolor: theme.custom.surface.soft,
              boxShadow: theme.custom.shadow.card,
            })}
          >
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1, columnGap: 1.1 }}
            >
              <Box
                sx={(theme) => ({
                  width: 32,
                  height: 32,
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
                <InsightsRoundedIcon sx={{ fontSize: 20 }} />
              </Box>
              <Typography
                sx={(theme) => ({
                  display: "flex",
                  alignItems: "center",
                  minHeight: 32,
                  fontWeight: 700,
                  color: theme.custom.text.heading,
                  marginInlineStart: "2px",
                  fontSize: { xs: "1rem", sm: "1.08rem" },
                })}
              >
                {t("about.section.4.title")}
              </Typography>
            </Stack>
            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: { xs: 1.9, sm: 2 },
                mb: 1.1,
                fontSize: { xs: "0.9rem", sm: "0.95rem" },
              }}
            >
              {t("about.section.4.content")}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 0.8, columnGap: 1.1 }}
            >
              <Box
                sx={(theme) => ({
                  width: 32,
                  height: 32,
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
                <Groups2RoundedIcon sx={{ fontSize: 20 }} />
              </Box>
              <Typography
                sx={(theme) => ({
                  display: "flex",
                  alignItems: "center",
                  minHeight: 32,
                  fontWeight: 700,
                  color: theme.custom.text.heading,
                  marginInlineStart: "2px",
                  fontSize: { xs: "1rem", sm: "1.08rem" },
                })}
              >
                {t("about.section.5.title")}
              </Typography>
            </Stack>
            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: { xs: 1.9, sm: 2 },
                mb: 1.4,
                fontSize: { xs: "0.9rem", sm: "0.95rem" },
              }}
            >
              {t("about.section.5.content")}
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mb: 1, columnGap: 1.1 }}
            >
              <Box
                sx={(theme) => ({
                  width: 32,
                  height: 32,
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
                <GppGoodRoundedIcon sx={{ fontSize: 20 }} />
              </Box>
              <Typography
                sx={(theme) => ({
                  display: "flex",
                  alignItems: "center",
                  minHeight: 32,
                  fontWeight: 700,
                  color: theme.custom.text.heading,
                  marginInlineStart: "2px",
                  fontSize: { xs: "1rem", sm: "1.08rem" },
                })}
              >
                {t("about.enterpriseAudience.title")}
              </Typography>
            </Stack>
            <Stack spacing={{ xs: 0.8, sm: 1 }}>
              {aboutEnterpriseAudienceKeys.map((itemKey) => (
                <Box
                  key={itemKey}
                  sx={(theme) => ({
                    p: { xs: 0.95, sm: 1.1 },
                    borderRadius: 2.5,
                    bgcolor: theme.custom.surface.muted,
                    border: "1px solid",
                    borderColor: alpha(theme.palette.text.primary, 0.06),
                  })}
                >
                  <Typography
                    sx={{
                      color: "text.secondary",
                      lineHeight: { xs: 1.8, sm: 1.9 },
                      fontSize: { xs: "0.88rem", sm: "0.93rem" },
                    }}
                  >
                    • {t(itemKey)}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Paper>
        </Stack>
      </ContentPanel>
    </Stack>
  );
}
