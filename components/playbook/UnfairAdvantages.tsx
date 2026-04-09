'use client';

import { motion } from 'framer-motion';
import { UNFAIR_ADVANTAGES } from '@/lib/playbook-data';
import SectionWrapper from './SectionWrapper';

export default function UnfairAdvantages() {
  return (
    <SectionWrapper id="advantages" number="07" title="The Edge">
      <div className="-mt-4">
        <p className="text-[#615d59] leading-relaxed">
          These are the specific plays that separated one application from 500 others.
          Not general advice. The actual tactics.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {UNFAIR_ADVANTAGES.map((adv, index) => (
          <motion.div
            key={adv.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-xl border p-5 ${
              adv.keyTactic
                ? 'border-red-200 bg-red-50'
                : 'border-red-100 bg-red-50/50'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-red-600 font-bold text-2xl leading-none">{adv.number}</span>
              {adv.keyTactic && (
                <span className="text-xs text-red-600 border border-red-200 rounded-full px-2 py-0.5 font-medium">
                  Key Tactic
                </span>
              )}
            </div>
            <p className="font-semibold text-[#1a1a18] mb-2">{adv.title}</p>
            <p className="text-sm text-[#615d59] leading-relaxed">{adv.body}</p>
          </motion.div>
        ))}
      </div>

      {/* Closing */}
      <div className="border-t border-black/[0.06] pt-8 text-center">
        <p className="text-[#1a1a18] text-sm leading-relaxed max-w-xl mx-auto italic">
          &ldquo;I went to Rutgers, not exactly a consulting target school. I landed offers at Putnam, Oliver Wyman,
          and MBB by networking aggressively, reaching out to Partners using their whitepapers, and starting case prep
          90 days out while everyone else started the week before. This is everything I know.&rdquo;
        </p>
        <p className="text-[#a39e98] text-xs mt-3">
          - The author
        </p>
      </div>
    </SectionWrapper>
  );
}
