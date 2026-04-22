import type {
  SearchQueryParams,
  UsersQueryParams,
  UsersResponse,
} from '@/types/user';
import { apiClient } from '@/api/apiClient';

interface RequestConfig {
  signal?: AbortSignal;
}

export const usersService = {
  getUsers: async (
    params: UsersQueryParams,
    config?: RequestConfig,
  ): Promise<UsersResponse> => {
    const { data } = await apiClient.get<UsersResponse>('/users', {
      params,
      signal: config?.signal,
    });
    return data;
  },

  searchUsers: async (
    params: SearchQueryParams,
    config?: RequestConfig,
  ): Promise<UsersResponse> => {
    const { data } = await apiClient.get<UsersResponse>('/users/search', {
      params,
      signal: config?.signal,
    });
    return data;
  },
};
