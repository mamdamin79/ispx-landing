import { Stack } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ContentPanel, PageIntro } from "../components/common";
import { MembersList, useMembersQuery } from "../features/members";

const PAGE_SIZE = 10;

export function MembersPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const membersQuery = useMembersQuery({
    pageNumber: page,
    pageSize: PAGE_SIZE,
  });

  return (
    <Stack spacing={2.5}>
      <PageIntro
        eyebrow={t("members.eyebrow")}
        title={t("members.title")}
        description={t("members.description")}
      />
      <ContentPanel
        title={t("members.panelTitle")}
        description={t("members.panelDescription")}
      >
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
        />
      </ContentPanel>
    </Stack>
  );
}
