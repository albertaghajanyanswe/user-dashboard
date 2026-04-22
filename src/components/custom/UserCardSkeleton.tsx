import { cn } from '@/lib/utils';

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div className={cn('animate-pulse rounded-md bg-dark-4', className)} />
  );
}

export function UserCardSkeleton() {
  return (
    <div className='rounded-2xl p-6 flex flex-col gap-4 bg-dark-3 border border-dark-4'>
      <div className='flex items-start gap-4'>
        <div className='h-14 w-14 rounded-full shrink-0 animate-pulse bg-dark-4' />
        <div className='flex-1 flex flex-col gap-2'>
          <SkeletonBlock className='h-4 w-3/4' />
          <SkeletonBlock className='h-3 w-1/3' />
          <SkeletonBlock className='h-3 w-1/2' />
        </div>
      </div>

      <div className='h-px bg-dark-4' />

      <div className='flex flex-col gap-3'>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className='flex items-center gap-2'>
            <div className='h-3.5 w-3.5 rounded animate-pulse shrink-0 bg-dark-4' />
            <SkeletonBlock
              className={cn('h-3', i % 2 === 0 ? 'w-3/4' : 'w-1/2')}
            />
          </div>
        ))}
      </div>

      <div className='flex justify-between'>
        <SkeletonBlock className='h-3 w-24' />
        <SkeletonBlock className='h-3 w-8' />
      </div>
    </div>
  );
}
