'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ReactNode } from 'react';

type Props = {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
};

export default function SectionWrapper({ id, number, title, children }: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id={id}
      ref={ref}
      className="py-16 border-b border-black/[0.06] last:border-b-0 scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-10"
      >
        <p className="text-red-600 font-bold text-xs tracking-widest uppercase mb-2">{number}</p>
        <h2 className="text-3xl font-bold text-[#1a1a18]">{title}</h2>
        <div className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-red-600 to-red-400" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-10"
      >
        {children}
      </motion.div>
    </section>
  );
}
