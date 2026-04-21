import { alpha, Box, Paper, Stack, Typography } from "@mui/material";
import { ContentPanel, PageIntro } from "../components/common";

const memberHighlights = [
  ["شرکت های پیمانکار", "دسترسی به فهرست اعضا و حوزه فعالیت"],
  ["پروفایل های سازمانی", "نمایش اطلاعات پایه، سوابق و خدمات"],
  ["جستجو و دسته بندی", "امکان تفکیک اعضا بر اساس تخصص و استان"],
];

export function MembersPage() {
  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow="فهرست اعضا"
        title="نمایش ساختارمند اعضا و فعالان سامانه"
        description="این صفحه می تواند برای معرفی اعضا، طبقه بندی شرکت ها و دسترسی سریع به اطلاعات تکمیلی هر عضو مورد استفاده قرار گیرد."
      />
      <ContentPanel
        title="نمای کلی اعضا"
        description="در این بخش بعدا می توانید جدول اعضا، فیلترها، جستجو و کارت های معرفی شرکت ها را قرار دهید."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: 2,
          }}
        >
          {memberHighlights.map(([title, description]) => (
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
                {description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </ContentPanel>
    </Stack>
  );
}
