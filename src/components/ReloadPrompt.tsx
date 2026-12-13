import React from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'

export default function ReloadPrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('SW Registered: ', r)
    },
    onRegisterError(error) {
      console.error('SW registration error', error)
    },
  })

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  if (!needRefresh) return null

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-[9999] pointer-events-none">
      <div className="bg-[#12161D] p-5 rounded-[8px] border border-[#1E242E] shadow-2xl flex flex-col gap-4 w-[calc(100vw-2rem)] sm:w-[340px] pointer-events-auto">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-[#3B82F6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="text-[#F5F7FA] font-display font-semibold text-[16px]">
              Update Available
            </h4>
            <p className="text-[#9AA3AF] text-[14px] leading-[1.45] mt-0.5">
              A newer version of FideTV is ready. Reload to apply.
            </p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={() => updateServiceWorker(true)}
            className="flex-1 min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] hover:bg-white px-4 rounded-[6px] text-[14px] font-semibold transition-colors duration-150"
          >
            Reload Now
          </button>
          <button
            onClick={() => close()}
            className="min-h-[44px] bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] text-[#9AA3AF] hover:text-[#F5F7FA] px-4 rounded-[6px] text-[14px] font-medium transition-colors duration-150"
          >
            Later
          </button>
        </div>
      </div>
    </div>
  )
}
