import { UserCard } from '@/components/custom/UserCard';
import { UserCardSkeleton } from '@/components/custom/UserCardSkeleton';
import type { User } from '@/types/user';
import { Search } from 'lucide-react';

interface UserListProps {
  users: User[];
  isLoading: boolean;
}

const SKELETON_COUNT = 12;

export function UserList({ users, isLoading }: UserListProps) {
  if (isLoading) {
    return (
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <UserCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center py-24 gap-4 rounded-2xl bg-dark-2 border border-dark-4'>
        <div className='text-5xl select-none opacity-30 grayscale'>
          <Search className='size-10 text-white' />
        </div>
        <p className='text-lg font-medium text-neutral-300'>No users found</p>
        <p className='text-sm text-neutral-300'>
          Try adjusting your search query
        </p>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
