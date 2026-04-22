import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(
      '[ErrorBoundary] Uncaught error:',
      error,
      info.componentStack,
    );
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className='min-h-screen bg-dark-1 flex items-center justify-center p-6'>
          <div className='max-w-md w-full rounded-2xl border border-dark-4 bg-dark-2 p-8 flex flex-col items-center gap-6 text-center'>
            <div className='flex items-center justify-center h-14 w-14 rounded-full bg-red-950/40 border border-red-500/20'>
              <AlertTriangle className='h-7 w-7 text-red-400' />
            </div>

            <div>
              <h2 className='text-xl font-bold text-white mb-2'>
                Something went wrong
              </h2>
              <p className='text-sm text-neutral-200'>
                An unexpected error occurred. You can try refreshing the page or
                resetting the component.
              </p>
              {this.state.error && (
                <p className='mt-3 text-xs font-mono text-red-400/70 bg-red-950/20 rounded-lg px-3 py-2 border border-red-500/10 text-left break-all'>
                  {this.state.error.message}
                </p>
              )}
            </div>

            <div className='flex gap-3 w-full'>
              <Button
                type='button'
                onClick={this.handleReset}
                className='flex-1 flex items-center justify-center gap-2 h-10 rounded-xl text-sm font-medium bg-dark-4 text-neutral-300 border border-dark-5 hover:bg-dark-5 transition-colors duration-150'
              >
                <RefreshCw className='h-4 w-4' />
                Try again
              </Button>
              <Button
                type='button'
                onClick={() => window.location.reload()}
                className='flex-1 h-10 rounded-xl text-sm font-medium bg-brand-600 text-white hover:bg-brand-700 transition-colors duration-150'
              >
                Reload page
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
