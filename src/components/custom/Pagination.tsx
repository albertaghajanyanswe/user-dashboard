import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading: boolean;
}

type PageItem = number | '...';

function getPageNumbers(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', total];
  }

  if (current >= total - 3) {
    return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  }

  return [1, '...', current - 1, current, current + 1, '...', total];
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  isLoading,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(page, totalPages);

  const goToPage = (target: number) => {
    if (isLoading) return;
    if (target === page) return;
    if (target < 1 || target > totalPages) return;
    onPageChange(target);
  };

  return (
    <nav
      className='flex items-center justify-center gap-1'
      aria-label='Pagination'
      role='navigation'
    >
      <PaginationButton
        onClick={() => goToPage(page - 1)}
        disabled={page === 1 || isLoading}
        aria-label='Previous page'
      >
        <ChevronLeft className='h-4 w-4' />
      </PaginationButton>

      {pageNumbers.map((p, i) =>
        p === '...' ? (
          <span
            key={`ellipsis-${i}`}
            className='w-9 h-9 flex items-center justify-center text-sm select-none text-neutral-200'
            aria-hidden='true'
          >
            {'. . .'}
          </span>
        ) : (
          <PaginationButton
            key={p}
            onClick={() => goToPage(p)}
            disabled={isLoading}
            isActive={p === page}
            aria-label={`Page ${p}`}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </PaginationButton>
        ),
      )}

      <PaginationButton
        onClick={() => goToPage(page + 1)}
        disabled={page === totalPages || isLoading}
        aria-label='Next page'
      >
        <ChevronRight className='h-4 w-4' />
      </PaginationButton>
    </nav>
  );
}

interface PaginationButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isActive?: boolean;
  children: React.ReactNode;
  'aria-label'?: string;
  'aria-current'?: 'page' | undefined;
}

function PaginationButton({
  onClick,
  disabled = false,
  isActive = false,
  children,
  'aria-label': ariaLabel,
  'aria-current': ariaCurrent,
}: PaginationButtonProps) {
  const handleClick = () => {
    if (disabled) return;
    onClick();
  };

  return (
    <Button
      type='button'
      onClick={handleClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      className={cn(
        'w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        isActive
          ? 'bg-brand-600 text-white'
          : 'text-neutral-200 border hover:bg-dark-4 hover:border-brand-600',
      )}
    >
      {children}
    </Button>
  );
}
