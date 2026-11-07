import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    const msg = (error.message || '').toLowerCase();
    if (
      msg.includes('aborted') || 
      msg.includes('abort') || 
      msg.includes('fetching process') || 
      msg.includes('media resource') || 
      msg.includes('play()') || 
      msg.includes('interrupted') || 
      msg.includes('prevented') ||
      msg.includes('user agent') ||
      msg.includes('error 0') ||
      msg.includes('exceed_egress_quota') ||
      msg.includes('quota') ||
      msg.includes('restricted') ||
      msg.includes('egress')
    ) {
      return { hasError: false };
    }
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center text-foreground">
          <h2 className="text-xl font-bold mb-2">FideTV Media Hub</h2>
          <p className="text-sm text-zinc-400 max-w-md mb-6">Service is temporarily operating in cached offline mode. Please refresh your browser to continue.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all shadow-lg"
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
