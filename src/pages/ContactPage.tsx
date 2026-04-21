import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { ContentPanel, PageIntro } from "../components/common";

export function ContactPage() {
  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow="ارتباط با ما"
        title="اطلاعات تماس و مسیرهای پشتیبانی"
        description="این صفحه می تواند برای نمایش اطلاعات تماس، فرم ارتباط با پشتیبانی، ساعات پاسخگویی و سایر راه های ارتباطی استفاده شود."
      />
      <ContentPanel
        title="راه های ارتباطی"
        description="در این بخش می توانید نشانی، شماره تماس، پست الکترونیکی و فرم ثبت درخواست را قرار دهید."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {[
            ["شماره تماس", "۰۲۱-۱۲۳۴۵۶۷۸"],
            ["پست الکترونیکی", "info@example.com"],
            ["نشانی", "تهران، خیابان نمونه، پلاک ۱۲"],
            ["ساعات پاسخگویی", "شنبه تا چهارشنبه، ۸ تا ۱۶"],
          ].map(([title, value]) => (
            <Paper
              key={title}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: alpha("#ffffff", 0.92),
                boxShadow: "0 12px 26px rgba(15, 23, 42, 0.06)",
              }}
            >
              <Typography sx={{ fontWeight: 700, color: "#16324f", mb: 0.75 }}>
                {title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", lineHeight: 1.9 }}
              >
                {value}
              </Typography>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
