import { memo } from 'react';

function FooterComponent() {
  return (
    <footer className='border-t border-dark-4 mt-12 py-6'>
      <p className='text-center text-xs text-neutral-200'>
        Powered by{' '}
        <a
          href='https://dummyjson.com'
          target='_blank'
          rel='noopener noreferrer'
          className='text-neutral-300 hover:text-brand-400'
        >
          DummyJSON API
        </a>
      </p>
    </footer>
  );
}

export const Footer = memo(FooterComponent);
