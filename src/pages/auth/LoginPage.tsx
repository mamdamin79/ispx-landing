import {
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";
import { AuthFormShell, AuthTextLink } from "../../components/auth";
import { useLocalizedPath } from "../../i18n/hooks";

export function LoginPage() {
  const { t } = useTranslation();
  const toLocalizedPath = useLocalizedPath();

  return (
    <AuthFormShell
      title={t("auth.login.title")}
      description={t("auth.login.description")}
      footer={
        <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
          {t("auth.login.noAccount")}{" "}
          <AuthTextLink
            component={RouterLink}
            to={toLocalizedPath("/auth/register")}
            underline="hover"
            sx={{ color: "secondary.main", fontWeight: 600 }}
          >
            {t("auth.login.createAccount")}
          </AuthTextLink>
        </Typography>
      }
    >
      <Stack spacing={2}>
        <TextField label={t("auth.login.usernameOrEmail")} fullWidth />
        <TextField label={t("auth.login.password")} type="password" fullWidth />
        <Stack
          direction="row"
          spacing={1}
          sx={{
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label={t("auth.login.rememberMe")}
          />
          <AuthTextLink
            component={RouterLink}
            to={toLocalizedPath("/auth/forgot-password")}
            underline="hover"
            sx={{ color: "secondary.main", fontWeight: 600 }}
          >
            {t("auth.login.forgotPassword")}
          </AuthTextLink>
        </Stack>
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
          {t("auth.login.submit")}
        </Button>
      </Stack>
    </AuthFormShell>
  );
}
