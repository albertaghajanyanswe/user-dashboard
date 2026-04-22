import { memo, useState } from 'react';
import { ErrorMessage } from '@/components/custom/ErrorMessage';
import { Pagination } from '@/components/custom/Pagination';
import { SearchBar } from '@/components/custom/SearchBar';
import { UserList } from '@/components/custom/UserList';
import { useDebounce } from '@/hooks/useDebounce';
import { useUsers } from '@/hooks/useUsers';

function UsersListPageComponent() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedSearch = useDebounce(searchQuery, 500);

  const { users, total, page, totalPages, setPage, isLoading, error } =
    useUsers(debouncedSearch);

  const isSearching = searchQuery !== debouncedSearch;

  return (
    <main className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6'>
      <div>
        <h2 className='text-3xl font-bold mb-1 text-white'>All Users</h2>
        <p className='text-sm text-neutral-200'>
          Browse and search through the user directory
        </p>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        isSearching={isSearching || isLoading}
        total={total}
      />

      {error && <ErrorMessage message={error} />}

      {!error && <UserList users={users} isLoading={isLoading} />}

      {!error && !isLoading && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          isLoading={isLoading}
        />
      )}
    </main>
  );
}

export const UsersListPage = memo(UsersListPageComponent);
