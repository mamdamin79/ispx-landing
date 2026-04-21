import { Stack } from "@mui/material";
import { ContentPanel, PageIntro } from "../components/common";

export function FaqPage() {
  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow="پرسش های متداول"
        title="پاسخ به سوالات متداول کاربران و اعضا"
        description="این صفحه برای پاسخگویی به سوالات رایج در زمینه ثبت نام، عضویت، فرآیندهای اجرایی و استفاده از خدمات سامانه در نظر گرفته شده است."
      />
      <ContentPanel
        title="سوالات پرتکرار"
        description="در این بخش می توانید مجموعه سوالات و پاسخ ها، راهنمای استفاده از خدمات و توضیحات لازم برای رفع ابهام کاربران را نمایش دهید."
      />
    </Stack>
  );
}
