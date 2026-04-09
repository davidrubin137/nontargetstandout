'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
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

const features = [
  {
    title: 'Cold Outreach Emails',
    desc: 'The exact cold email template and the partner whitepaper tactic that gets responses when everyone else gets ignored.',
  },
  {
    title: 'The 2:2:2 Networking Strategy',
    desc: 'How to sequence your outreach to build confidence before you burn your best connections at MBB.',
  },
  {
    title: 'TMAY Framework',
    desc: 'A 5-step structure for your 90-second Tell Me About Yourself, including the tie-forward technique most candidates miss.',
  },
  {
    title: 'The X-Y-Z Bullet Formula',
    desc: 'The resume bullet formula with real examples that gets non-target applications through the screen.',
  },
  {
    title: '90-Day Case Prep Plan',
    desc: 'Why you need to start 3 months out, what to do every day, and how to build a live partner practice routine.',
  },
  {
    title: "The 6 Unfair Advantages",
    desc: 'The specific tactics that separated one application from 500 others, including how to get a Partner to champion you.',
  },
];

const pillars = [
  {
    number: '01',
    title: 'Getting your resume seen',
    desc: "A great resume from a non-target school won't get looked at without a referral. Learn how to get Partners to champion you before you even apply.",
  },
  {
    number: '02',
    title: 'Passing the behavioral',
    desc: 'The airport test is real. Learn how to build stories, deliver your TMAY, and make interviewers actually want to work with you.',
  },
  {
    number: '03',
    title: 'Crushing the case',
    desc: 'Non-targets who fail do so because they start the week before. Learn the 90-day daily practice structure that separates offers from rejections.',
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.1, ease: 'easeOut' as const },
  }),
};

export default function Home() {
  const featuresRef = useRef(null);
  const featuresInView = useInView(featuresRef, { once: true, margin: '-60px' });

  const pillarsRef = useRef(null);
  const pillarsInView = useInView(pillarsRef, { once: true, margin: '-60px' });

  const quoteRef = useRef(null);
  const quoteInView = useInView(quoteRef, { once: true, margin: '-60px' });

  return (
    <div className="min-h-screen bg-white text-[#1a1a18]">
      {/* Nav */}
      <nav className="border-b border-black/[0.06] px-6 py-4 flex items-center justify-between bg-white sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center font-bold text-sm text-white">N</div>
          <span className="font-semibold text-[#1a1a18]">NonTargetStandOut</span>
        </div>
        <SocialLinks size="sm" />
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-red-50/40 via-white to-white">
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block bg-red-50 border border-red-200 text-red-600 text-xs font-medium px-3 py-1 rounded-full mb-6">
              Built by a non-target who landed offers at MBB, Tier 2, and boutique
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl font-bold leading-tight mb-6 text-[#1a1a18]"
          >
            The consulting recruiting playbook{' '}
            <span className="text-red-600">non-target schools</span>{' '}
            never give you
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-lg text-[#615d59] max-w-2xl mx-auto mb-10"
          >
            The exact strategy, networking scripts, resume bullets, TMAY framework, and 90-day case prep plan
            that helped a non-target student land offers at MBB, Tier 2, and boutique consulting firms.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <EmailGate />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <FadeInSection>
          <h2 className="text-2xl font-bold text-center mb-10 text-[#1a1a18]">What&apos;s inside</h2>
        </FadeInSection>
        <div ref={featuresRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              animate={featuresInView ? 'visible' : 'hidden'}
              variants={cardVariants}
              className="bg-white border border-black/[0.06] shadow-sm rounded-xl p-5 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-[#1a1a18] mb-2">{feature.title}</h3>
              <p className="text-sm text-[#615d59] leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quote */}
      <motion.section
        ref={quoteRef}
        initial={{ opacity: 0, y: 20 }}
        animate={quoteInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto px-6 py-12 text-center"
      >
        <blockquote className="text-[#1a1a18] text-lg leading-relaxed italic">
          &ldquo;I went to Rutgers, not exactly a consulting target school. I landed offers at Putnam, Oliver Wyman,
          and MBB by networking aggressively, reaching out to Partners using their whitepapers, and starting case prep
          90 days out while everyone else started the week before. This playbook has everything I know.&rdquo;
        </blockquote>
        <p className="mt-4 text-[#a39e98] text-sm">- The author</p>
      </motion.section>

      {/* Three pillars */}
      <section className="bg-[#f8f7f5] w-full">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <FadeInSection>
            <h2 className="text-2xl font-bold text-center mb-4 text-[#1a1a18]">The non-target student&apos;s edge</h2>
            <p className="text-[#615d59] text-center mb-10 max-w-xl mx-auto">
              Most non-target students fail at one of three things. The playbook fixes all three.
            </p>
          </FadeInSection>
          <div ref={pillarsRef} className="grid sm:grid-cols-3 gap-5">
            {pillars.map((item, i) => (
              <motion.div
                key={item.number}
                custom={i}
                initial="hidden"
                animate={pillarsInView ? 'visible' : 'hidden'}
                variants={cardVariants}
                className="bg-white border border-black/[0.06] shadow-sm rounded-xl p-6"
              >
                <div className="text-red-600 font-bold text-2xl mb-3">{item.number}</div>
                <h3 className="font-semibold text-[#1a1a18] mb-2">{item.title}</h3>
                <p className="text-sm text-[#615d59] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-6 py-16 text-center">
        <FadeInSection>
          <h2 className="text-3xl font-bold mb-4 text-[#1a1a18]">Ready to stand out?</h2>
          <p className="text-[#615d59] mb-8">
            Seven sections. The full strategy. Drop your email and get instant access.
          </p>
          <EmailGate />
        </FadeInSection>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/[0.06] px-6 py-10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-[#a39e98] text-sm text-center sm:text-left">
            NonTargetStandOut. Built for students who have to work twice as hard to get the same shot.
          </p>
          <SocialLinks />
        </div>
      </footer>
    </div>
  );
}
