import {
  Alert,
  alpha,
  Box,
  Chip,
  CircularProgress,
  Pagination,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import type { MembersResponse } from "../types";

function sanitizeText(value: string | null | undefined) {
  const normalized = value?.trim();
  return normalized ? normalized : "-";
}

type MembersListProps = {
  data?: MembersResponse;
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  page: number;
  onPageChange: (page: number) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

export function MembersList({
  data,
  isLoading,
  isError,
  errorMessage,
  page,
  onPageChange,
  searchTerm,
  onSearchChange,
}: MembersListProps) {
  const { t } = useTranslation();

  if (isLoading && !data) {
    return (
      <Stack spacing={1.5} sx={{ py: 5, alignItems: "center" }}>
        <CircularProgress size={34} color="primary" />
        <Typography sx={{ color: "text.secondary" }}>
          {t("members.loading")}
        </Typography>
      </Stack>
    );
  }

  if (isError) {
    return (
      <Alert
        severity="error"
        sx={{ borderRadius: (theme) => theme.custom.radius.control }}
      >
        {errorMessage || t("members.error")}
      </Alert>
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <Stack spacing={2}>
        <TextField
          label={t("members.field.companyName")}
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("members.searchPlaceholder")}
          size="small"
          fullWidth
        />
        <Alert
          severity="info"
          sx={{ borderRadius: (theme) => theme.custom.radius.control }}
        >
          {searchTerm.trim() ? t("members.searchEmpty") : t("members.empty")}
        </Alert>
      </Stack>
    );
  }

  return (
    <Stack spacing={2}>
      <TextField
        label={t("members.field.companyName")}
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={t("members.searchPlaceholder")}
        size="medium"
        fullWidth
      />

      <Paper
        elevation={0}
        sx={(theme) => ({
          borderRadius: theme.custom.radius.panel,
          overflow: "hidden",
          bgcolor: alpha(theme.palette.background.paper, 0.96),
          boxShadow: theme.custom.shadow.panel,
          border: "1px solid",
          borderColor: theme.custom.border.subtle,
        })}
      >
        <TableContainer
          sx={{
            overflowX: "auto",
            "& .MuiTableCell-root": {
              px: { xs: 1.2, sm: 1.6 },
              py: 1.35,
              textAlign: "start",
            },
          }}
        >
          <Table sx={{ minWidth: 860, width: "100%" }}>
            <TableHead>
              <TableRow
                sx={(theme) => ({
                  bgcolor: alpha(theme.palette.primary.light, 0.12),
                  "& .MuiTableCell-root": {
                    borderBottomColor: theme.palette.divider,
                    fontSize: "0.82rem",
                  },
                })}
              >
                {[
                  t("members.field.companyName"),
                  t("members.field.role"),
                  t("members.field.nationalIdentifier"),
                  t("members.field.city"),
                  t("members.field.registrationNumber"),
                ].map((label) => (
                  <TableCell
                    key={label}
                    sx={{
                      fontWeight: 700,
                      color: "text.primary",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.items.map((member, index) => {
                return (
                  <TableRow
                    key={member.companyId}
                    hover
                    sx={(theme) => ({
                      bgcolor:
                        index % 2 === 0
                          ? alpha(theme.palette.background.paper, 0.96)
                          : alpha(theme.palette.primary.light, 0.06),
                      "&:hover": {
                        bgcolor: alpha(theme.palette.primary.light, 0.12),
                      },
                      "&:last-child td": { borderBottom: 0 },
                      "& .MuiTableCell-root": {
                        verticalAlign: "top",
                        borderBottomColor: alpha(
                          theme.palette.text.primary,
                          0.06
                        ),
                      },
                    })}
                  >
                    <TableCell sx={{ minWidth: 180 }}>
                      <Typography
                        sx={{ fontWeight: 700, color: "text.primary" }}
                      >
                        {sanitizeText(member.companyName)}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ minWidth: 120 }}>
                      <Chip
                        label={sanitizeText(member.role)}
                        size="small"
                        sx={(theme) => ({
                          bgcolor: alpha(theme.palette.primary.light, 0.14),
                          color: theme.palette.primary.dark,
                          fontWeight: 600,
                        })}
                      />
                    </TableCell>
                    <TableCell
                      sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                    >
                      {sanitizeText(member.nationalIdentifier)}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "text.secondary",
                        whiteSpace: "normal",
                        minWidth: 150,
                      }}
                    >
                      {sanitizeText(member.city)}
                    </TableCell>
                    <TableCell
                      sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                    >
                      {sanitizeText(member.registrationNumber)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          sx={(theme) => ({
            px: { xs: 1.5, sm: 2 },
            py: 1.3,
            borderTop: "1px solid",
            borderColor: theme.palette.divider,
            bgcolor: theme.custom.surface.muted,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          })}
        >
          <Pagination
            color="primary"
            page={page}
            count={Math.max(data.totalPages, 1)}
            onChange={(_, value) => onPageChange(value)}
            shape="rounded"
            size="small"
          />
        </Box>
      </Paper>
    </Stack>
  );
}
