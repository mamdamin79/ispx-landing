export type MemberProduct = {
  id: number | null;
  name: string | null;
};

export type MemberCompany = {
  companyId: string;
  userId: string;
  nationalIdentifier: string | null;
  registrationNumber: string | null;
  companyName: string;
  role: string;
  roleId: number;
  mainProduct: MemberProduct[];
  city: string | null;
  businessNumbers: string[];
};

export type PaginatedResponse<T> = {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

export type MembersQueryParams = {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
};

export type MembersResponse = PaginatedResponse<MemberCompany>;
