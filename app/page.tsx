'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import EmailGate from '@/components/EmailGate';
import SocialLinks from '@/components/SocialLinks';

function FadeInSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const products = [
  {
    eyebrow: 'Consulting Standout',
    title: 'The Consulting Recruiting Playbook',
    description:
      'The networking scripts, resume bullets, TMAY framework, and 90-day case prep plan that got a non-target student offers at MBB, Tier 2, and boutique.',
    stats: [
      { label: 'Offers', value: 'MBB + T2' },
      { label: 'Sections', value: '7' },
    ],
    redirectTo: '/playbook',
    cta: 'Get the Consulting Playbook',
  },
  {
    eyebrow: 'MBA Standout',
    title: 'The Deferred MBA Playbook',
    description:
      'The four essays, real before-and-after revisions, and admissions voice rules that landed four M7 deferred admits (Wharton, Booth, Columbia, MIT) from a non-target school.',
    stats: [
      { label: 'M7 Admits', value: '4' },
      { label: 'Sections', value: '7' },
    ],
    redirectTo: '/mba',
    cta: 'Get the MBA Playbook',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a18]">
      {/* Nav */}
      <nav className="border-b border-black/[0.06] px-6 py-4 flex items-center justify-between bg-white sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center font-bold text-sm text-white">S</div>
          <span className="font-semibold text-[#1a1a18]">Standout</span>
        </div>
        <SocialLinks size="sm" />
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-red-50/40 via-white to-white">
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block bg-red-50 border border-red-200 text-red-600 text-xs font-medium px-3 py-1 rounded-full mb-6">
              Built for students who have to work twice as hard to get the same shot
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl font-bold leading-tight mb-6 text-[#1a1a18]"
          >
            Playbooks from a <span className="text-red-600">non-target</span> who landed the offers anyway
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-lg text-[#615d59] max-w-2xl mx-auto"
          >
            The actual moves, scripts, and essays that worked — written by someone who did it, not a coach selling
            advice. Pick the playbook you need.
          </motion.p>
        </div>
      </section>

      {/* Product cards */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((p, i) => (
            <FadeInSection key={p.eyebrow} delay={i * 0.1}>
              <div className="h-full flex flex-col bg-white border border-black/[0.06] shadow-sm rounded-2xl p-8 hover:shadow-md transition-shadow">
                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">{p.eyebrow}</p>
                <h2 className="text-2xl font-bold text-[#1a1a18] mb-3">{p.title}</h2>
                <p className="text-[#615d59] leading-relaxed mb-5">{p.description}</p>
                <div className="flex gap-6 mb-6">
                  {p.stats.map((s) => (
                    <div key={s.label} className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-red-600">{s.value}</span>
                      <span className="text-sm text-[#a39e98]">{s.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-auto">
                  <EmailGate redirectTo={p.redirectTo} buttonLabel={p.cta} />
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-[#f8f7f5] w-full">
        <div className="max-w-2xl mx-auto px-6 py-16 text-center">
          <FadeInSection>
            <blockquote className="text-[#1a1a18] text-lg leading-relaxed italic">
              &ldquo;I went to Rutgers. On paper, I look like every other non-target applicant. I landed offers at
              MBB and Oliver Wyman for consulting, and four M7 admits for my deferred MBA. These playbooks are
              everything I learned doing it — no generic advice, just what actually worked.&rdquo;
            </blockquote>
            <p className="mt-4 text-[#a39e98] text-sm">- The author</p>
          </FadeInSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/[0.06] px-6 py-10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-[#a39e98] text-sm text-center sm:text-left">
            Standout. Built for students who have to work twice as hard to get the same shot.
          </p>
          <SocialLinks />
        </div>
      </footer>
    </div>
  );
}
