import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Doctor Greens Application Error:', error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: undefined });
    window.location.href = '/';
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-cream flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white border border-forest/10 p-8 rounded-2xl shadow-md">
            <div className="w-12 h-12 mx-auto rounded-full bg-sage-light text-forest flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-serif text-forest mb-2">Something went wrong</h1>
            <p className="text-charcoal-muted text-sm mb-6">
              We encountered an unexpected issue while rendering this page.
            </p>
            <button
              onClick={this.handleReset}
              className="bg-forest text-white hover:bg-primary-green px-5 py-2.5 rounded-full text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Return to Homepage</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
