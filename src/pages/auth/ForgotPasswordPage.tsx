import { Alert, Button, Stack, TextField, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";
import { AuthFormShell, AuthTextLink } from "../../components/auth";
import { useLocalizedPath } from "../../i18n/hooks";

export function ForgotPasswordPage() {
  const { t } = useTranslation();
  const toLocalizedPath = useLocalizedPath();

  return (
    <AuthFormShell
      title={t("auth.forgot.title")}
      description={t("auth.forgot.description")}
      footer={
        <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
          {t("auth.forgot.remembered")}{" "}
          <AuthTextLink
            component={RouterLink}
            to={toLocalizedPath("/auth/login")}
            underline="hover"
            sx={{ color: "secondary.main", fontWeight: 600 }}
          >
            {t("auth.forgot.backToLogin")}
          </AuthTextLink>
        </Typography>
      }
    >
      <Stack spacing={2}>
        <Alert severity="info" sx={{ borderRadius: 3 }}>
          {t("auth.forgot.info")}
        </Alert>
        <TextField label={t("auth.forgot.emailOrMobile")} fullWidth />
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
          {t("auth.forgot.submit")}
        </Button>
      </Stack>
    </AuthFormShell>
  );
}
