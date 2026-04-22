# ISPX Landing Frontend

Frontend for the ISPX landing/project portal built with React, TypeScript, Vite, MUI, `react-i18next`, and React Query.

## Stack

- React 19
- TypeScript
- Vite
- MUI
- React Router
- react-i18next
- Axios
- @tanstack/react-query
- @tanstack/react-query-devtools

## Run the project

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Environment

Create a `.env` file based on `.env.example`.

```env
VITE_API_BASE_URL=https://ispxapi.avalweb.site
```

`VITE_API_BASE_URL` is used by the shared Axios client in `src/lib/api/client.ts`.

## Project structure

```text
src/
  components/        Shared UI building blocks
  data/              Static local data used by pages/layout
  features/          Feature-based modules with API + query + UI
  i18n/              Language config, helpers, initialization
  lib/               Shared infrastructure (api client, query client)
  locales/           Translation files
  pages/             Route-level page components
  theme/             MUI theme setup
```

## Recommended feature structure

For any feature that talks to an API, follow this pattern:

```text
src/features/<feature-name>/
  api/
    getSomething.ts
    createSomething.ts
  hooks/
    useSomethingQuery.ts
    useCreateSomethingMutation.ts
  components/
    SomethingList.tsx
    SomethingFilters.tsx
  types.ts
  index.ts
```

### Responsibility of each file

- `api/*`
  - raw HTTP calls only
  - use the shared `apiClient`
  - no UI logic here
  - no React Query logic here

- `hooks/*`
  - wrap API calls with React Query
  - define query keys
  - define cache behavior
  - keep query/mutation logic reusable

- `components/*`
  - render the feature UI
  - receive data/state via props when possible
  - avoid direct API logic inside presentational components

- `types.ts`
  - request/response/data model types for the feature

- `index.ts`
  - clean export surface for the feature

- `pages/*`
  - compose the page
  - connect route state, filters, and feature hooks
  - should stay relatively small

## Example: members feature

The `members` feature is the current reference implementation.

```text
src/features/members/
  api/getMembers.ts
  hooks/useMembersQuery.ts
  components/MembersList.tsx
  types.ts
  index.ts
```

Flow:

1. `getMembers.ts` sends the request with Axios.
2. `useMembersQuery.ts` wraps it with React Query.
3. `MembersPage.tsx` calls the hook.
4. `MembersList.tsx` renders loading, error, empty, and success states.

This separation makes it easier to:

- reuse the same query in multiple places
- add filters, pagination, and search later
- test logic separately from rendering
- avoid large page components

## React Query setup

### Global setup

React Query is initialized in two places:

- `src/lib/query/queryClient.ts`
- `src/main.tsx`

`queryClient.ts` defines the global defaults:

- `retry: 1` for queries
- `refetchOnWindowFocus: false`
- `staleTime: 30_000`
- `retry: 0` for mutations

`main.tsx` provides the app with:

- `QueryClientProvider`
- `ReactQueryDevtools` in development only

### Shared query client

```ts
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
    mutations: {
      retry: 0,
    },
  },
});
```

## How to add a new query-based feature

Example: `projects`

### 1) Add feature folder

```text
src/features/projects/
  api/getProjects.ts
  hooks/useProjectsQuery.ts
  components/ProjectsList.tsx
  types.ts
  index.ts
```

### 2) Define feature types

```ts
export type Project = {
  id: string;
  name: string;
};

export type ProjectsResponse = {
  items: Project[];
};
```

### 3) Add raw API function

```ts
import { apiClient } from "../../../lib/api/client";
import type { ProjectsResponse } from "../types";

export async function getProjects(): Promise<ProjectsResponse> {
  const { data } = await apiClient.get<ProjectsResponse>("/api/projects");
  return data;
}
```

### 4) Add query hook

```ts
import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../api/getProjects";

export const projectsQueryKeys = {
  all: ["projects"] as const,
};

export function useProjectsQuery() {
  return useQuery({
    queryKey: projectsQueryKeys.all,
    queryFn: getProjects,
  });
}
```

### 5) Render in the page

```tsx
const projectsQuery = useProjectsQuery();
```

Then pass data/state to a feature component.

## Query key rules

Use stable, predictable query keys.

Examples:

```ts
["members"]
["members", { pageNumber: 1, pageSize: 10 }]
["projects", { search: "oil" }]
["project", projectId]
```

Recommended rule:

- list queries: `['feature', params]`
- detail queries: `['feature', id]`
- keep keys centralized in the feature hook file or a dedicated query-keys file

## Mutations pattern

For create/update/delete flows, use the same feature structure.

Example:

```text
src/features/projects/
  api/createProject.ts
  hooks/useCreateProjectMutation.ts
```

Recommended mutation flow:

- call API from `api/createProject.ts`
- wrap it with `useMutation`
- invalidate or update related queries in `onSuccess`

Example:

```ts
const queryClient = useQueryClient();

return useMutation({
  mutationFn: createProject,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
  },
});
```

## API layer rules

Use `src/lib/api/client.ts` as the single Axios instance.

Current setup:

```ts
import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});
```

Good practices for extending it later:

- add auth token handling with interceptors
- add common error normalization
- keep feature endpoints out of page components
- do not create multiple Axios instances unless necessary

## UI state rules for data screens

Each data-driven feature component should handle these states clearly:

- loading
- error
- empty
- success

The `members` feature already follows this pattern in `src/features/members/components/MembersList.tsx`.

## Bilingual setup

This project supports bilingual UI with:

- language-prefixed routes: `/fa/...` and `/en/...`
- `react-i18next` for translations
- dynamic direction: `fa -> rtl`, `en -> ltr`
- language switcher in the header that keeps the current path

### Core i18n files

- `src/i18n/config.ts`
- `src/i18n/i18n.ts`
- `src/i18n/hooks.ts`
- `src/locales/fa/common.json`
- `src/locales/en/common.json`

### Adding new text

1. Add the translation key to both locale files.
2. Use `t("namespace.key")` in the component.

Example:

```tsx
const { t } = useTranslation();
return <span>{t("members.loading")}</span>;
```

## Team conventions

- keep page components focused on layout and composition
- keep API requests inside `features/*/api`
- keep React Query logic inside `features/*/hooks`
- keep reusable infra inside `src/lib`
- prefer adding new features under `src/features` instead of putting API logic directly in `pages`
- when a feature grows, add more files inside that feature instead of creating one giant hook/component

## Useful commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run check
```
