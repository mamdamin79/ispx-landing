import { apiClient } from "../../../lib/api/client";
import type { MembersQueryParams, MembersResponse } from "../types";

const MEMBERS_ENDPOINT = "/api/user/getall";

export async function getMembers(
  params: MembersQueryParams = {}
): Promise<MembersResponse> {
  const normalizedSearch = params.searchTerm?.trim() ?? "";

  const { data } = await apiClient.get<MembersResponse>(MEMBERS_ENDPOINT, {
    params: {
      pageNumber: params.pageNumber ?? 1,
      pageSize: params.pageSize ?? 10,
      ...(normalizedSearch
        ? {
            companyName: normalizedSearch,
          }
        : {}),
    },
  });

  return data;
}
