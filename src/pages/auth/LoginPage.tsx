import {
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { AuthFormShell, AuthTextLink } from "../../components/auth";

export function LoginPage() {
  return (
    <AuthFormShell
      title="ورود به حساب کاربری"
      description="برای دسترسی به خدمات کاربران، نام کاربری یا ایمیل و رمز عبور خود را وارد کنید."
      footer={
        <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
          حساب ندارید؟{" "}
          <AuthTextLink
            component={RouterLink}
            to="/auth/register"
            underline="hover"
            sx={{ color: "#2563a6", fontWeight: 700 }}
          >
            ایجاد حساب جدید
          </AuthTextLink>
        </Typography>
      }
    >
      <Stack spacing={2}>
        <TextField label="ایمیل یا نام کاربری" fullWidth />
        <TextField label="رمز عبور" type="password" fullWidth />
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
        >
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="مرا به خاطر بسپار"
          />
          <AuthTextLink
            component={RouterLink}
            to="/auth/forgot-password"
            underline="hover"
            sx={{ color: "#2563a6", fontWeight: 700 }}
          >
            رمز عبور را فراموش کرده اید؟
          </AuthTextLink>
        </Stack>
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
          ورود به سامانه
        </Button>
      </Stack>
    </AuthFormShell>
  );
}
