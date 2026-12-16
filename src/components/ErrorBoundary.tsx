import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.href = '/blog';
  };

  override render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[#041A54] text-white flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full bg-[#08246E] border border-white/15 rounded-2xl p-8 shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-white/10 text-white flex items-center justify-center mx-auto border border-white/15">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <div className="space-y-2">
              <h2 className="font-display font-extrabold text-2xl text-white">
                Unable to Display Content
              </h2>
              <p className="text-sm text-[#D7E3FC] font-sans leading-relaxed">
                I ran into an unexpected display issue on this page. Head back to the blog or reload the view.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="/blog"
                onClick={() => this.setState({ hasError: false, error: undefined })}
                className="flex-1 min-h-[44px] py-3 px-4 bg-[#D4262C] hover:bg-[#B81E24] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg inline-flex items-center justify-center"
              >
                Back to Blog
              </a>
              <button
                onClick={() => window.location.reload()}
                className="py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
