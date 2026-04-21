import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { ContentPanel, PageIntro } from "../components/common";

export function RegisterPage() {
  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow="ثبت نام"
        title="آغاز فرآیند عضویت و تکمیل اطلاعات متقاضیان"
        description="این صفحه می تواند فرآیند ثبت نام، الزامات اولیه، مدارک مورد نیاز و مسیر پیگیری درخواست را به صورت شفاف برای کاربران نمایش دهد."
      />
      <ContentPanel
        title="مراحل ثبت نام"
        description="در ادامه می توانید فرم ثبت نام، راهنمای تکمیل اطلاعات و وضعیت بررسی درخواست ها را در این قسمت قرار دهید."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {["ایجاد حساب", "تکمیل مشخصات", "ارسال مدارک"].map((step, index) => (
            <Paper
              key={step}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: alpha("#ffffff", 0.92),
                boxShadow: "0 12px 26px rgba(15, 23, 42, 0.06)",
              }}
            >
              <Typography sx={{ color: "#2563a6", fontWeight: 800, mb: 0.75 }}>
                مرحله {index + 1}
              </Typography>
              <Typography sx={{ fontWeight: 700, color: "#16324f" }}>
                {step}
              </Typography>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
