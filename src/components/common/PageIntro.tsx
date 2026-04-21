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
      sx={{
        p: { xs: 2, sm: 2.5, md: 3 },
        borderRadius: { xs: 4, md: 5 },
        bgcolor: alpha("#ffffff", 0.96),
        boxShadow: "0 20px 44px rgba(15, 23, 42, 0.08)",
      }}
    >
      <Stack spacing={1.5}>
        {eyebrow ? (
          <Typography
            sx={{
              color: "#2563a6",
              fontWeight: 800,
              fontSize: { xs: "0.75rem", sm: "0.82rem" },
            }}
          >
            {eyebrow}
          </Typography>
        ) : null}
        <Typography
          variant="h4"
          sx={{
            color: "#16324f",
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
