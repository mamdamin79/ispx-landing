import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { AuthFormShell, AuthTextLink } from "../../components/auth";

export function ForgotPasswordPage() {
  return (
    <AuthFormShell
      title="بازیابی رمز عبور"
      description="ایمیل یا شماره موبایل ثبت شده خود را وارد کنید تا دستورالعمل بازیابی رمز عبور برای شما ارسال شود."
      footer={
        <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
          رمز عبور خود را به خاطر آوردید؟{" "}
          <AuthTextLink
            component={RouterLink}
            to="/auth/login"
            underline="hover"
            sx={{ color: "#2563a6", fontWeight: 700 }}
          >
            بازگشت به ورود
          </AuthTextLink>
        </Typography>
      }
    >
      <Stack spacing={2}>
        <Alert severity="info" sx={{ borderRadius: 3 }}>
          این نسخه به صورت MVP است و فعلا فقط نمای فرم و مسیرها را آماده می کند.
        </Alert>
        <TextField label="ایمیل یا شماره همراه" fullWidth />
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
          ارسال لینک بازیابی
        </Button>
      </Stack>
    </AuthFormShell>
  );
}
