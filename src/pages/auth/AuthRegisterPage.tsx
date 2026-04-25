import { Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";
import { AuthFormShell, AuthTextLink } from "../../components/auth";
import { useLocalizedPath } from "../../i18n/hooks";

export function AuthRegisterPage() {
  const { t } = useTranslation();
  const toLocalizedPath = useLocalizedPath();

  return (
    <AuthFormShell
      title={t("auth.register.title")}
      description={t("auth.register.description")}
      footer={
        <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
          {t("auth.register.alreadyHaveAccount")}{" "}
          <AuthTextLink
            component={RouterLink}
            to={toLocalizedPath("/auth/login")}
            underline="hover"
            sx={{ color: "secondary.main", fontWeight: 600 }}
          >
            {t("auth.register.login")}
          </AuthTextLink>
        </Typography>
      }
    >
      <Stack spacing={2}>
        <TextField label={t("auth.register.fullName")} fullWidth />
        <TextField label={t("auth.register.email")} type="email" fullWidth />
        <TextField label={t("auth.register.mobile")} fullWidth />
        <TextField
          select
          label={t("auth.register.userType")}
          defaultValue="contractor"
          fullWidth
        >
          <MenuItem value="contractor">
            {t("auth.register.userType.contractor")}
          </MenuItem>
          <MenuItem value="employer">
            {t("auth.register.userType.employer")}
          </MenuItem>
          <MenuItem value="company">
            {t("auth.register.userType.company")}
          </MenuItem>
        </TextField>
        <TextField
          label={t("auth.register.password")}
          type="password"
          fullWidth
        />
        <TextField
          label={t("auth.register.confirmPassword")}
          type="password"
          fullWidth
        />
        <Button
          variant="contained"
          size="large"
          sx={(theme) => ({
            py: 1.2,
            borderRadius: 999,
            bgcolor: theme.palette.primary.main,
            boxShadow: theme.custom.shadow.brandSoft,
          })}
        >
          {t("auth.register.submit")}
        </Button>
      </Stack>
    </AuthFormShell>
  );
}
