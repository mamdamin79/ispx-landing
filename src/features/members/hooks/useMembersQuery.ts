import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMembers } from "../api/getMembers";
import type { MembersQueryParams } from "../types";

export const membersQueryKeys = {
  all: ["members"] as const,
  list: (params: Required<MembersQueryParams>) =>
    [...membersQueryKeys.all, params] as const,
};

export function useMembersQuery(params: MembersQueryParams = {}) {
  const normalizedParams = {
    pageNumber: params.pageNumber ?? 1,
    pageSize: params.pageSize ?? 10,
    searchTerm: params.searchTerm?.trim() ?? "",
  };

  return useQuery({
    queryKey: membersQueryKeys.list(normalizedParams),
    queryFn: () => getMembers(normalizedParams),
    placeholderData: keepPreviousData,
  });
}
