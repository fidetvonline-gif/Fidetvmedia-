import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
  variant?: 'success' | 'error' | 'info';
}

export const Toast: React.FC<ToastProps> = ({
  message,
  isVisible,
  onClose,
  variant = 'success',
}) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  const borderColor =
    variant === 'error' ? 'border-[#E10600]/60' : 'border-[#1E242E]';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.18 }}
          className={`fixed bottom-6 right-6 z-[100] max-w-sm bg-[#12161D] border ${borderColor} text-[#F5F7FA] px-4 py-3 rounded-[8px] shadow-2xl flex items-center gap-3`}
        >
          {variant === 'error' ? (
            <AlertCircle className="w-5 h-5 text-[#E10600] shrink-0" />
          ) : variant === 'info' ? (
            <Info className="w-5 h-5 text-[#3B82F6] shrink-0" />
          ) : (
            <CheckCircle className="w-5 h-5 text-[#12805C] shrink-0" />
          )}
          <span className="text-[14px] font-medium leading-[1.4]">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
