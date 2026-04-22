import { useEffect, useState, useCallback } from 'react';
import type { User, UsersResponse } from '@/types/user';
import { usersService } from '@/api/services/users';

const PAGE_LIMIT = 12;

interface UseUsersState {
  users: User[];
  total: number;
  isLoading: boolean;
  error: string | null;
  page: number;
  search: string;
}

interface UseUsersReturn extends Omit<UseUsersState, 'search'> {
  totalPages: number;
  setPage: (page: number) => void;
}

function isAbortError(err: unknown): boolean {
  return (
    err instanceof Error &&
    (err.name === 'AbortError' || err.name === 'CanceledError')
  );
}

export function useUsers(debouncedSearch: string): UseUsersReturn {
  const [state, setState] = useState<UseUsersState>({
    users: [],
    total: 0,
    isLoading: true,
    error: null,
    page: 1,
    search: debouncedSearch,
  });

  const currentPage = state.search !== debouncedSearch ? 1 : state.page;
  const currentSearch = debouncedSearch;

  const setPage = useCallback((nextPage: number) => {
    setState((prev) => ({ ...prev, page: nextPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async (): Promise<void> => {
      setState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
        page: currentPage,
        search: currentSearch,
      }));

      try {
        const skip = (currentPage - 1) * PAGE_LIMIT;
        const response: UsersResponse = currentSearch.trim()
          ? await usersService.searchUsers(
              { q: currentSearch.trim(), limit: PAGE_LIMIT, skip },
              { signal: controller.signal },
            )
          : await usersService.getUsers(
              { limit: PAGE_LIMIT, skip },
              { signal: controller.signal },
            );

        setState((prev) => ({
          ...prev,
          users: response.users,
          total: response.total,
          isLoading: false,
        }));
      } catch (err) {
        if (isAbortError(err)) return;
        const message =
          err instanceof Error ? err.message : 'Failed to fetch users';
        setState((prev) => ({ ...prev, isLoading: false, error: message }));
      }
    };

    void fetchUsers();

    return () => {
      controller.abort();
    };
  }, [currentPage, currentSearch]);

  const totalPages = Math.ceil(state.total / PAGE_LIMIT);

  return {
    users: state.users,
    total: state.total,
    isLoading: state.isLoading,
    error: state.error,
    page: currentPage,
    totalPages,
    setPage,
  };
}
