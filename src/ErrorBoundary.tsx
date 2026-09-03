import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: ''
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred'
    };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Richmount Spices Application Error:', error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.clear();
    } catch {
      // ignore
    }
    window.location.reload();
  };

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBFDF9] flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-[#DFEAE2]">
            <div className="w-14 h-14 bg-[#007832]/10 text-[#007832] rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl">
              🌿
            </div>
            <h1 className="text-xl font-bold text-[#142419] mb-2 font-serif-title">
              Richmount Spices
            </h1>
            <p className="text-xs text-[#4B6353] mb-6">
              The application encountered a display refresh state.
            </p>
            <button
              onClick={this.handleReset}
              className="px-6 py-2.5 bg-[#007832] text-white text-xs font-semibold rounded-lg hover:bg-[#006028] transition-colors cursor-pointer"
            >
              Reset & Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
