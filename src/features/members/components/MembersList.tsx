import {
  Alert,
  alpha,
  Box,
  Chip,
  CircularProgress,
  InputAdornment,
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
      <Stack spacing={2}>
        <TextField
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("members.searchPlaceholder")}
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Typography sx={{ color: "#64748b", fontSize: "1rem" }}>
                  ⌕
                </Typography>
              </InputAdornment>
            ),
          }}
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
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={t("members.searchPlaceholder")}
        size="small"
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 999,
            bgcolor: alpha("#ffffff", 0.88),
            boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Typography sx={{ color: "#64748b", fontSize: "1rem" }}>
                ⌕
              </Typography>
            </InputAdornment>
          ),
        }}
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
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 860 }}>
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: alpha("#eef4fa", 0.95),
                  "& .MuiTableCell-root": {
                    borderBottomColor: alpha("#16324f", 0.1),
                  },
                }}
              >
                {[
                  t("members.field.companyName"),
                  t("members.field.role"),
                  t("members.field.nationalIdentifier"),
                  t("members.field.city"),
                  t("members.field.registrationNumber"),
                  t("members.field.mainProducts"),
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
              {data.items.map((member) => {
                const products = getProductNames(member);

                return (
                  <TableRow
                    key={member.companyId}
                    hover
                    sx={{
                      "&:last-child td": { borderBottom: 0 },
                      "& .MuiTableCell-root": {
                        verticalAlign: "top",
                        borderBottomColor: alpha("#0f172a", 0.06),
                      },
                    }}
                  >
                    <TableCell sx={{ minWidth: 180 }}>
                      <Typography
                        sx={{ fontWeight: 800, color: "#16324f", mb: 0.75 }}
                      >
                        {sanitizeText(member.companyName)}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "text.secondary" }}
                      >
                        {member.companyId.slice(0, 8)}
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
                      sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                    >
                      {sanitizeText(member.city)}
                    </TableCell>
                    <TableCell
                      sx={{ color: "text.secondary", whiteSpace: "nowrap" }}
                    >
                      {sanitizeText(member.registrationNumber)}
                    </TableCell>
                    <TableCell sx={{ minWidth: 260 }}>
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
