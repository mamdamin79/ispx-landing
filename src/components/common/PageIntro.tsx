import { alpha, Paper, Stack, Typography } from "@mui/material";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <Paper
      elevation={0}
      sx={(theme) => ({
        p: { xs: 2, sm: 2.5, md: 3 },
        borderRadius: theme.custom.radius.panel,
        bgcolor: alpha(theme.palette.background.paper, 0.96),
        boxShadow: theme.custom.shadow.panel,
      })}
    >
      <Stack spacing={1.5}>
        {eyebrow ? (
          <Typography
            sx={{
              color: "secondary.main",
              fontWeight: 700,
              fontSize: { xs: "0.75rem", sm: "0.82rem" },
            }}
          >
            {eyebrow}
          </Typography>
        ) : null}
        <Typography
          variant="h4"
          sx={{
            color: "text.primary",
            fontSize: { xs: "1.3rem", sm: "1.6rem", md: "1.9rem" },
            lineHeight: 1.6,
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ color: "text.secondary", lineHeight: 2 }}>
          {description}
        </Typography>
      </Stack>
    </Paper>
  );
}
