import type { ChangeEvent } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  isSearching: boolean;
  total: number;
}

export function SearchBar({
  value,
  onChange,
  isSearching,
  total,
}: SearchBarProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className='flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between'>
      <div className='relative w-full sm:max-w-xl'>
        <Search
          className={cn(
            'absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none',
            isSearching ? 'text-brand-400' : 'text-neutral-200',
          )}
        />
        <Input
          type='text'
          value={value}
          onChange={handleChange}
          placeholder='Search users by name...'
          className={cn(
            'w-full h-10 px-10 rounded-lg text-sm outline-none transition-all duration-200',
            'bg-dark-3 border border-dark-5',
            'text-neutral-200 placeholder:text-neutral-200',
            'focus:border-brand-600',
          )}
        />
        {value && (
          <Button
            type='button'
            onClick={handleClear}
            className='absolute right-3 top-1/2 -translate-y-1/2  rounded-md transition-colors text-neutral-200 bg-dark-3 p-0'
            aria-label='Clear search'
          >
            <X className='h-3.5 w-3.5' />
          </Button>
        )}
      </div>

      <p className='text-sm shrink-0 text-neutral-200'>
        {isSearching ? (
          <span className='text-brand-400'>Searching…</span>
        ) : (
          <>
            <span className='text-neutral-200 font-semibold'>{total}</span>{' '}
            {total === 1 ? 'user' : 'users'} found
          </>
        )}
      </p>
    </div>
  );
}
