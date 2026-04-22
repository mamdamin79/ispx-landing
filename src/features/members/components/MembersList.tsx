import {
  Alert,
  alpha,
  Box,
  Chip,
  CircularProgress,
  Pagination,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import type { MemberCompany, MembersResponse } from "../types";

function sanitizeText(value: string | null | undefined) {
  const normalized = value?.trim();
  return normalized ? normalized : "-";
}

function getProductNames(member: MemberCompany) {
  return member.mainProduct
    .map((product) => product.name?.trim())
    .filter((name): name is string => Boolean(name));
}

type MembersListProps = {
  data?: MembersResponse;
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  page: number;
  onPageChange: (page: number) => void;
};

export function MembersList({
  data,
  isLoading,
  isError,
  errorMessage,
  page,
  onPageChange,
}: MembersListProps) {
  const { t } = useTranslation();

  if (isLoading && !data) {
    return (
      <Stack alignItems="center" spacing={1.5} sx={{ py: 5 }}>
        <CircularProgress size={34} sx={{ color: "#163a63" }} />
        <Typography sx={{ color: "text.secondary" }}>
          {t("members.loading")}
        </Typography>
      </Stack>
    );
  }

  if (isError) {
    return (
      <Alert severity="error" sx={{ borderRadius: 3 }}>
        {errorMessage || t("members.error")}
      </Alert>
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <Alert severity="info" sx={{ borderRadius: 3 }}>
        {t("members.empty")}
      </Alert>
    );
  }

  return (
    <Stack spacing={2}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
      >
        <Typography sx={{ color: "#16324f", fontWeight: 800 }}>
          {t("members.resultsCount", { count: data.totalCount })}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {t("members.pageStatus", {
            page: data.pageNumber,
            totalPages: data.totalPages,
          })}
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        {data.items.map((member) => {
          const products = getProductNames(member);

          return (
            <Paper
              key={member.companyId}
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 4,
                bgcolor: alpha("#ffffff", 0.95),
                boxShadow: "0 16px 32px rgba(15, 23, 42, 0.08)",
                border: "1px solid",
                borderColor: alpha("#16324f", 0.08),
              }}
            >
              <Stack spacing={1.4}>
                <Box>
                  <Typography
                    sx={{ fontWeight: 800, color: "#16324f", mb: 0.5 }}
                  >
                    {sanitizeText(member.companyName)}
                  </Typography>
                  <Chip
                    label={sanitizeText(member.role)}
                    size="small"
                    sx={{
                      bgcolor: alpha("#e6f0fa", 0.95),
                      color: "#16324f",
                      fontWeight: 700,
                    }}
                  />
                </Box>

                <Stack spacing={1}>
                  {[
                    [
                      t("members.field.nationalIdentifier"),
                      sanitizeText(member.nationalIdentifier),
                    ],
                    [t("members.field.city"), sanitizeText(member.city)],
                    [
                      t("members.field.registrationNumber"),
                      sanitizeText(member.registrationNumber),
                    ],
                  ].map(([label, value]) => (
                    <Box
                      key={label}
                      sx={{
                        p: 1.15,
                        borderRadius: 2.5,
                        bgcolor: alpha("#f8fbff", 0.95),
                        border: "1px solid",
                        borderColor: alpha("#0f172a", 0.06),
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          display: "inline-block",
                          minWidth: { xs: 108, sm: 124 },
                          color: "#16324f",
                          fontWeight: 800,
                          fontSize: "0.78rem",
                          mr: 0.8,
                        }}
                      >
                        {label}:
                      </Typography>
                      <Typography
                        component="span"
                        variant="body2"
                        sx={{ color: "text.secondary", lineHeight: 1.9 }}
                      >
                        {value}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Box>
                  <Typography sx={{ fontWeight: 800, color: "#16324f", mb: 1 }}>
                    {t("members.field.mainProducts")}
                  </Typography>
                  {products.length > 0 ? (
                    <Stack
                      direction="row"
                      spacing={0.8}
                      useFlexGap
                      flexWrap="wrap"
                    >
                      {products.slice(0, 4).map((product) => (
                        <Chip
                          key={product}
                          label={product}
                          sx={{
                            bgcolor: alpha("#163a63", 0.08),
                            color: "#16324f",
                            fontWeight: 600,
                          }}
                        />
                      ))}
                    </Stack>
                  ) : (
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary" }}
                    >
                      {t("members.noProducts")}
                    </Typography>
                  )}
                </Box>
              </Stack>
            </Paper>
          );
        })}
      </Box>

      {data.totalPages > 1 ? (
        <Stack alignItems="center" sx={{ pt: 1 }}>
          <Pagination
            color="primary"
            page={page}
            count={data.totalPages}
            onChange={(_, value) => onPageChange(value)}
            shape="rounded"
          />
        </Stack>
      ) : null}
    </Stack>
  );
}
