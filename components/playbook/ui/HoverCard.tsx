'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function HoverCard({
  children,
  className = ''
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 12px 24px -8px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`bg-white shadow-sm border border-black/[0.06] rounded-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
