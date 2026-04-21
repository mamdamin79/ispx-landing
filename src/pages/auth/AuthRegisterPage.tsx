import { Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { AuthFormShell, AuthTextLink } from "../../components/auth";

export function AuthRegisterPage() {
  return (
    <AuthFormShell
      title="ایجاد حساب کاربری"
      description="برای شروع فرآیند عضویت و دسترسی به پنل کاربران، اطلاعات اولیه خود را تکمیل کنید."
      footer={
        <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
          قبلا ثبت نام کرده اید؟{" "}
          <AuthTextLink
            component={RouterLink}
            to="/auth/login"
            underline="hover"
            sx={{ color: "#2563a6", fontWeight: 700 }}
          >
            ورود به حساب
          </AuthTextLink>
        </Typography>
      }
    >
      <Stack spacing={2}>
        <TextField label="نام و نام خانوادگی" fullWidth />
        <TextField label="ایمیل" type="email" fullWidth />
        <TextField label="شماره همراه" fullWidth />
        <TextField select label="نوع کاربر" defaultValue="contractor" fullWidth>
          <MenuItem value="contractor">پیمانکار</MenuItem>
          <MenuItem value="employer">کارفرما</MenuItem>
          <MenuItem value="company">نماینده شرکت</MenuItem>
        </TextField>
        <TextField label="رمز عبور" type="password" fullWidth />
        <TextField label="تکرار رمز عبور" type="password" fullWidth />
        <Button
          variant="contained"
          size="large"
          sx={{
            py: 1.2,
            borderRadius: 999,
            bgcolor: "#163a63",
            boxShadow: "0 14px 28px rgba(22, 58, 99, 0.18)",
          }}
        >
          ایجاد حساب
        </Button>
      </Stack>
    </AuthFormShell>
  );
}
