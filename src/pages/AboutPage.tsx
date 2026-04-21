import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { ContentPanel, PageIntro } from "../components/common";

export function AboutPage() {
  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow="درباره سامانه"
        title="معرفی اهداف، ماموریت و ساختار سامانه"
        description="این بخش می تواند به معرفی جایگاه سامانه، اهداف اجرایی، مخاطبان اصلی و نقش آن در توسعه نظام مبادلات پیمانکاری فرعی اختصاص پیدا کند."
      />
      <ContentPanel
        title="ماموریت و چشم انداز"
        description="در این صفحه می توانید اطلاعات رسمی درباره ماموریت سامانه، سیاست های کلی، فرآیندهای کلیدی و شرح خدمات ارائه شده به ذی نفعان را نمایش دهید."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {[
            "شفافیت در تعاملات",
            "تسهیل فرآیندهای اجرایی",
            "تمرکز خدمات الکترونیکی",
            "پشتیبانی از اعضا",
          ].map((item) => (
            <Paper
              key={item}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: alpha("#ffffff", 0.92),
                boxShadow: "0 12px 26px rgba(15, 23, 42, 0.06)",
              }}
            >
              <Typography sx={{ fontWeight: 700, color: "#16324f" }}>
                {item}
              </Typography>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
