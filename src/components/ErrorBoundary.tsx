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
        <div className="min-h-screen bg-[#0B0E13] flex flex-col items-center justify-center p-6 text-center text-[#F5F7FA]">
          <div className="max-w-md bg-[#12161D] border border-[#1E242E] rounded-[8px] p-8 space-y-4">
            <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">
              This page is taking a break
            </h2>
            <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">
              Please refresh the page to continue watching live channels or reading news.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] px-6 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] text-[14px] font-semibold transition-colors duration-150"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
