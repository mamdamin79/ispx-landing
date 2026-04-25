import { Stack } from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ContentPanel } from "../components/common";
import { MembersList, useMembersQuery } from "../features/members";

const PAGE_SIZE = 10;

export function MembersPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 350);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [searchTerm]);

  const handleSearchChange = (value: string) => {
    setPage(1);
    setSearchTerm(value);
  };

  const membersQuery = useMembersQuery({
    pageNumber: page,
    pageSize: PAGE_SIZE,
    searchTerm: debouncedSearchTerm,
  });

  return (
    <Stack spacing={2.5}>
      <ContentPanel title={t("members.panelTitle")}>
        <MembersList
          data={membersQuery.data}
          isLoading={membersQuery.isLoading}
          isError={membersQuery.isError}
          errorMessage={
            membersQuery.error instanceof Error
              ? membersQuery.error.message
              : undefined
          }
          page={page}
          onPageChange={setPage}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
        />
      </ContentPanel>
    </Stack>
  );
}
