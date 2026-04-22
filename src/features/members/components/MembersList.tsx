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
      <Stack spacing={2}>
        <TextField
          label={t("members.field.companyName")}
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("members.searchPlaceholder")}
          size="small"
          fullWidth
        />
        <Alert severity="info" sx={{ borderRadius: 3 }}>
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
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          bgcolor: alpha("#ffffff", 0.96),
          boxShadow: "0 16px 32px rgba(15, 23, 42, 0.08)",
          border: "1px solid",
          borderColor: alpha("#16324f", 0.08),
        }}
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
                sx={{
                  bgcolor: alpha("#eef4fa", 0.95),
                  "& .MuiTableCell-root": {
                    borderBottomColor: alpha("#16324f", 0.1),
                    fontSize: "0.82rem",
                  },
                }}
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
                      fontWeight: 800,
                      color: "#16324f",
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
                    sx={{
                      bgcolor:
                        index % 2 === 0
                          ? alpha("#ffffff", 0.96)
                          : alpha("#f8fbff", 0.72),
                      "&:hover": {
                        bgcolor: alpha("#eaf3fc", 0.7),
                      },
                      "&:last-child td": { borderBottom: 0 },
                      "& .MuiTableCell-root": {
                        verticalAlign: "top",
                        borderBottomColor: alpha("#0f172a", 0.06),
                      },
                    }}
                  >
                    <TableCell sx={{ minWidth: 180 }}>
                      <Typography sx={{ fontWeight: 800, color: "#16324f" }}>
                        {sanitizeText(member.companyName)}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ minWidth: 120 }}>
                      <Chip
                        label={sanitizeText(member.role)}
                        size="small"
                        sx={{
                          bgcolor: alpha("#e6f0fa", 0.95),
                          color: "#16324f",
                          fontWeight: 700,
                        }}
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
          sx={{
            px: { xs: 1.5, sm: 2 },
            py: 1.3,
            borderTop: "1px solid",
            borderColor: alpha("#16324f", 0.1),
            bgcolor: alpha("#f8fbff", 0.9),
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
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
