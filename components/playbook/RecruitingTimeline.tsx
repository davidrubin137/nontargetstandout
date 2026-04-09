'use client';

import { motion } from 'framer-motion';
import { TIMELINE_MONTHS } from '@/lib/playbook-data';
import InsiderTip from './ui/InsiderTip';
import HoverCard from './ui/HoverCard';
import SectionWrapper from './SectionWrapper';

export default function RecruitingTimeline() {
  return (
    <SectionWrapper id="timeline" number="02" title="Recruiting Timeline">
      <p className="text-[#615d59] leading-relaxed -mt-4">
        Consulting recruiting runs earlier than most students expect. Non-target students who win start months before their classmates.
      </p>

      {/* Timeline grid */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-5">When to Do What</h3>
        {/* Mobile: stacked list */}
        <div className="sm:hidden space-y-3">
          {TIMELINE_MONTHS.map((month) => (
            <div key={month.label} className="bg-white shadow-sm border border-black/[0.06] rounded-xl p-4">
              <p className="font-semibold text-[#1a1a18] text-sm mb-2">{month.label}</p>
              {month.strategy && (
                <div className="mb-2">
                  <p className="text-xs text-red-600 uppercase tracking-wide font-medium mb-0.5">Strategy Firms</p>
                  <p className="text-xs text-[#615d59]">{month.strategyNote}</p>
                </div>
              )}
              {month.nonStrategy && (
                <div>
                  <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-0.5">Big 4 / Ops</p>
                  <p className="text-xs text-[#a39e98]">{month.nonStrategyNote}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop: grid layout */}
        <div className="hidden sm:block overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Month headers */}
            <div className="grid gap-1 mb-1" style={{ gridTemplateColumns: `120px repeat(${TIMELINE_MONTHS.length}, 1fr)` }}>
              <div />
              {TIMELINE_MONTHS.map((m) => (
                <div key={m.short} className="text-center text-xs text-[#a39e98] font-medium py-1">
                  {m.short}
                </div>
              ))}
            </div>

            {/* Strategy row */}
            <div className="grid gap-1 mb-1" style={{ gridTemplateColumns: `120px repeat(${TIMELINE_MONTHS.length}, 1fr)` }}>
              <div className="text-xs text-[#615d59] font-medium flex items-center pr-3">
                Strategy Firms
              </div>
              {TIMELINE_MONTHS.map((m) => (
                <motion.div
                  key={m.short}
                  whileHover={{ scale: 1.1 }}
                  className={`h-8 rounded relative group ${m.strategy ? 'bg-red-500' : 'bg-[#f8f7f5]'} transition-colors cursor-default`}
                >
                  {m.strategyNote && m.strategy && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-[#1a1a18] text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      {m.strategyNote}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1a1a18]" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Non-strategy row */}
            <div className="grid gap-1" style={{ gridTemplateColumns: `120px repeat(${TIMELINE_MONTHS.length}, 1fr)` }}>
              <div className="text-xs text-[#615d59] font-medium flex items-center pr-3">
                Big 4 / Ops
              </div>
              {TIMELINE_MONTHS.map((m) => (
                <motion.div
                  key={m.short}
                  whileHover={{ scale: 1.1 }}
                  className={`h-8 rounded relative group ${m.nonStrategy ? 'bg-[#1a1a18]/30' : 'bg-[#f8f7f5]'} transition-colors cursor-default`}
                >
                  {m.nonStrategyNote && m.nonStrategy && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-[#1a1a18] text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      {m.nonStrategyNote}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1a1a18]" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4 mt-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-red-500" />
                <span className="text-xs text-[#a39e98]">Strategy firms active</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm bg-[#1a1a18]/30" />
                <span className="text-xs text-[#a39e98]">Big 4 / Ops active</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phase descriptions */}
      <div className="grid sm:grid-cols-3 gap-3">
        <HoverCard className="p-4">
          <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-2">March - June</p>
          <p className="text-sm font-semibold text-[#1a1a18] mb-1">Build the Foundation</p>
          <p className="text-sm text-[#615d59] leading-relaxed">Case prep starts now. Network aggressively. Develop your TMAY and behavioral stories. Get early applications in for strategy firms.</p>
        </HoverCard>
        <HoverCard className="p-4">
          <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-2">July - August</p>
          <p className="text-sm font-semibold text-[#1a1a18] mb-1">Execute</p>
          <p className="text-sm text-[#615d59] leading-relaxed">Mock cases daily with a partner. Apply heavily across your list. Interviews start. Strategy firms first, Big 4 right behind.</p>
        </HoverCard>
        <HoverCard className="p-4">
          <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-2">September - October</p>
          <p className="text-sm font-semibold text-[#1a1a18] mb-1">Close</p>
          <p className="text-sm text-[#615d59] leading-relaxed">Finish interview rounds. Secure your offer. Non-strategy firms may run into October, so stay sharp.</p>
        </HoverCard>
      </div>

      {/* 90-day rule callout */}
      <InsiderTip label="The 90-day rule: the most important thing on this page" variant="key">
        <p>
          <strong className="text-[#1a1a18]">Start case prep 90 days before your first interview.</strong> Case every single day, 2-3 hours.
          This is the single biggest differentiator between non-target students who get offers and those who don&apos;t.
          Most people start the week before. That&apos;s why they fail. You now know. Don&apos;t waste it.
        </p>
      </InsiderTip>
    </SectionWrapper>
  );
}
