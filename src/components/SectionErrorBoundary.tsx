import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
  sectionName?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

interface State {
  hasError: boolean;
}

export class SectionErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`[SectionErrorBoundary:${this.props.sectionName || 'Section'}]`, error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
    this.props.onRetry?.();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div
          role="status"
          className={`bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${this.props.className || ''}`}
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#9AA3AF] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[16px] font-display font-semibold text-[#F5F7FA]">
                {this.props.sectionName
                  ? `${this.props.sectionName} is taking a break`
                  : 'This section is taking a break'}
              </p>
              <p className="text-[14px] text-[#9AA3AF]">
                {this.props.description || 'Please try again in a few minutes, or continue browsing below.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={this.handleReset}
            className="min-h-[44px] px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] text-[14px] font-semibold rounded-[6px] inline-flex items-center justify-center gap-2 shrink-0 transition-colors duration-150"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default SectionErrorBoundary;
