import React, { useState, useEffect } from 'react';
import { Terminal, ShieldAlert, CheckCircle, RefreshCw, Copy, ExternalLink, Activity, Server, AlertTriangle } from 'lucide-react';

export interface LogEntry {
  id: string;
  timestamp: string;
  method: string;
  path: string;
  status: number;
  statusText: string;
  requestPayload?: any;
  responsePayload?: any;
  error?: string;
  durationMs: number;
}

interface FidesaveDiagnosticsProps {
  logs: LogEntry[];
  onClearLogs: () => void;
  onRunHealthCheck: () => void;
  healthStatus: any;
  healthLoading: boolean;
}

export default function FidesaveDiagnostics({
  logs,
  onClearLogs,
  onRunHealthCheck,
  healthStatus,
  healthLoading
}: FidesaveDiagnosticsProps) {
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyLogs = () => {
    const report = JSON.stringify({
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      healthStatus,
      logs
    }, null, 2);
    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-5 text-[#F5F7FA] mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[#1E242E]">
        <div>
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[#3B82F6]" />
            <h3 className="font-display font-semibold text-[18px] text-[#F5F7FA]">FideSave API Diagnostics</h3>
          </div>
          <p className="text-[14px] text-[#9AA3AF] mt-0.5">
            Track request paths, payload parameters, and server responses.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onRunHealthCheck}
            disabled={healthLoading}
            className="flex items-center gap-1.5 min-h-[44px] px-4 bg-[#F5F7FA] hover:bg-white disabled:opacity-50 text-[#0B0E13] rounded-[6px] text-[13px] font-semibold transition-colors"
          >
            {healthLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Activity className="w-3.5 h-3.5" />}
            Test API Health
          </button>
          <button
            onClick={handleCopyLogs}
            className="flex items-center gap-1.5 min-h-[44px] px-3.5 bg-[#171D27] hover:border-[#3B82F6] text-[#F5F7FA] rounded-[6px] text-[13px] font-medium transition-colors border border-[#1E242E]"
          >
            <Copy className="w-3.5 h-3.5" />
            {copied ? 'Copied Report!' : 'Export Report'}
          </button>
          <button
            onClick={onClearLogs}
            className="min-h-[44px] px-3.5 bg-[#171D27] hover:border-[#3B82F6] text-[#9AA3AF] hover:text-[#F5F7FA] rounded-[6px] text-[13px] font-medium transition-colors border border-[#1E242E]"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Health Status Bar */}
      {healthStatus && (
        <div className="my-4 p-3.5 bg-[#0B0E13] border border-[#1E242E] rounded-[8px] flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${
              healthStatus.status === 'ok' && !healthStatus.stale 
                ? 'bg-[#12805C]' 
                : healthStatus.status === 'unknown' || healthStatus.stale 
                ? 'bg-amber-500' 
                : 'bg-[#E10600]'
            }`} />
            <div>
              <span className="font-medium text-[#9AA3AF]">Endpoint Status: </span>
              <span className={
                healthStatus.status === 'ok' && !healthStatus.stale 
                  ? 'text-[#12805C] font-semibold' 
                  : healthStatus.status === 'unknown' || healthStatus.stale 
                  ? 'text-amber-400 font-semibold' 
                  : 'text-[#E10600] font-semibold'
              }>
                {healthStatus.status === 'ok' && !healthStatus.stale ? 'Operational' : healthStatus.status === 'unknown' ? 'Status Unknown (Fallback)' : 'Degraded / Stale'}
              </span>
              <span className="text-[#9AA3AF] ml-3">Environment: {healthStatus.environment || 'container'} ({window.location.hostname})</span>
              {healthStatus.stale && <span className="text-amber-400 ml-2 font-mono text-[11px] bg-amber-950/30 px-1.5 py-0.5 rounded-[4px] border border-amber-800/40">SWR Stale Cache</span>}
            </div>
          </div>
          <span className="text-[#9AA3AF] font-mono text-[12px] tabular-nums">{healthStatus.timestamp ? new Date(healthStatus.timestamp).toLocaleTimeString() : ''}</span>
        </div>
      )}

      {/* Logs Table / List */}
      <div className="mt-4">
        {logs.length === 0 ? (
          <div className="text-center py-10 bg-[#0B0E13] rounded-[8px] border border-dashed border-[#1E242E]">
            <Server className="w-8 h-8 text-[#9AA3AF]/50 mx-auto mb-2" />
            <p className="text-[14px] text-[#9AA3AF]">No API requests recorded yet.</p>
            <p className="text-[12px] text-[#9AA3AF]/70 mt-1">Paste a media URL above and click Analyze to trace the request path.</p>
          </div>
        ) : (
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {logs.map((log) => {
              const isSuccess = log.status >= 200 && log.status < 300;
              return (
                <div
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className={`p-3 rounded-[8px] border transition-colors cursor-pointer flex items-center justify-between text-[12px] ${
                    isSuccess
                      ? 'bg-[#0B0E13] border-[#1E242E] hover:border-[#3B82F6]'
                      : 'bg-[#E10600]/10 border-[#E10600]/30 hover:border-[#E10600]'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <span className={`px-2 py-0.5 rounded-[4px] font-mono text-[11px] font-semibold uppercase ${
                      isSuccess ? 'bg-[#12805C]/15 text-[#12805C] border border-[#12805C]/30' : 'bg-[#E10600]/15 text-[#E10600] border border-[#E10600]/30'
                    }`}>
                      {log.method}
                    </span>
                    <span className="font-mono text-[#F5F7FA] truncate">{log.path}</span>
                    <span className="text-[#9AA3AF] font-mono tabular-nums">({log.durationMs}ms)</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`font-mono px-2 py-0.5 rounded-[4px] text-[11px] font-semibold tabular-nums ${
                      isSuccess ? 'text-[#12805C] bg-[#12805C]/10' : 'text-[#E10600] bg-[#E10600]/10'
                    }`}>
                      {log.status} {log.statusText}
                    </span>
                    <span className="text-[#9AA3AF] tabular-nums">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-[#0B0E13]/85 flex items-center justify-center p-4">
          <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 border-b border-[#1E242E] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-[4px] font-mono text-[12px] font-semibold uppercase ${
                  selectedLog.status >= 200 && selectedLog.status < 300 ? 'bg-[#12805C]/15 text-[#12805C]' : 'bg-[#E10600]/15 text-[#E10600]'
                }`}>
                  {selectedLog.method}
                </span>
                <span className="font-mono text-[14px] font-semibold text-[#F5F7FA]">{selectedLog.path}</span>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-[#9AA3AF] hover:text-[#F5F7FA] px-2.5 py-1 rounded-[6px] bg-[#171D27] border border-[#1E242E]"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto text-[12px] font-mono">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0B0E13] p-3 rounded-[8px] border border-[#1E242E]">
                  <span className="text-[#9AA3AF] block mb-1">Status Code</span>
                  <span className={selectedLog.status >= 200 && selectedLog.status < 300 ? 'text-[#12805C] font-bold' : 'text-[#E10600] font-bold'}>
                    {selectedLog.status} {selectedLog.statusText}
                  </span>
                </div>
                <div className="bg-[#0B0E13] p-3 rounded-[8px] border border-[#1E242E]">
                  <span className="text-[#9AA3AF] block mb-1">Response Time</span>
                  <span className="text-[#F5F7FA] tabular-nums">{selectedLog.durationMs}ms</span>
                </div>
              </div>

              {selectedLog.requestPayload && (
                <div>
                  <span className="text-[#9AA3AF] font-semibold block mb-1">Request Payload:</span>
                  <pre className="bg-[#0B0E13] p-3 rounded-[8px] border border-[#1E242E] text-[#F5F7FA] overflow-x-auto max-h-40">
                    {JSON.stringify(selectedLog.requestPayload, null, 2)}
                  </pre>
                </div>
              )}

              <div>
                <span className="text-[#9AA3AF] font-semibold block mb-1">Server Response:</span>
                <pre className="bg-[#0B0E13] p-3 rounded-[8px] border border-[#1E242E] text-[#F5F7FA] overflow-x-auto max-h-60">
                  {JSON.stringify(selectedLog.responsePayload || selectedLog.error, null, 2)}
                </pre>
              </div>
            </div>

            <div className="p-4 border-t border-[#1E242E] bg-[#0B0E13] flex justify-end">
              <button
                onClick={() => setSelectedLog(null)}
                className="min-h-[44px] px-4 bg-[#171D27] hover:border-[#3B82F6] border border-[#1E242E] text-[#F5F7FA] rounded-[6px] text-[13px] font-semibold transition-colors"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
