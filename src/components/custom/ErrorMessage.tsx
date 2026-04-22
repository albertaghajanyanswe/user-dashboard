import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      className='flex items-center gap-3 p-4 rounded-xl bg-red-950/30 border border-red-500/20'
      role='alert'
    >
      <AlertCircle className='h-5 w-5 shrink-0 text-red-400' />
      <div>
        <p className='text-sm font-medium text-red-400'>Something went wrong</p>
        <p className='text-xs mt-0.5 text-neutral-200'>{message}</p>
      </div>
    </div>
  );
}
