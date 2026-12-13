import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function LiveEventBanner({ isCardOnly = false }: { isCardOnly?: boolean }) {
  const navigate = useNavigate();
  const [isOpen] = useState(false);

  if (isCardOnly || !isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          onClick={() => navigate('/live')}
          className="bg-[#12161D] border-b border-[#1E242E] py-2.5 px-4 text-xs text-[#F5F7FA] cursor-pointer"
        />
      )}
    </AnimatePresence>
  );
}
