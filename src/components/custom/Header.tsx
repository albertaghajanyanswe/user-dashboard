import { Users } from 'lucide-react';
import { memo } from 'react';

function HeaderComponent() {
  return (
    <header className='sticky top-0 z-10 border-b border-dark-4 bg-dark-3'>
      <div className='mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3'>
        <div className='flex items-center justify-center h-8 w-8 rounded-lg bg-brand-600'>
          <Users className='h-4 w-4 text-white' />
        </div>
        <h1 className='text-lg font-bold text-white'>User Dashboard</h1>
      </div>
    </header>
  );
}

export const Header = memo(HeaderComponent);
