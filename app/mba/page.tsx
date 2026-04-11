import Link from 'next/link';
import { MBAPlaybookSidebar, MBAPlaybookMobileNav } from '@/components/mba-playbook/MBAPlaybookNav';
import ProgressBar from '@/components/playbook/ui/ProgressBar';
import SocialLinks from '@/components/SocialLinks';
import MBALandscape from '@/components/mba-playbook/MBALandscape';
import MBATimeline from '@/components/mba-playbook/MBATimeline';
import MBAResume from '@/components/mba-playbook/MBAResume';
import StoryDiscovery from '@/components/mba-playbook/StoryDiscovery';
import EssayTypes from '@/components/mba-playbook/EssayTypes';
import AdmissionsVoice from '@/components/mba-playbook/AdmissionsVoice';
import UnderdogEdge from '@/components/mba-playbook/UnderdogEdge';

export const metadata = {
  title: 'MBA Standout | The Deferred MBA Playbook',
  description: 'The deferred MBA essay playbook that landed four M7 admits (Wharton, Booth, Columbia, MIT) from a non-target school.',
};

export default function MBAPlaybookPage() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a18]">
      <ProgressBar />
      {/* Top nav */}
      <nav className="border-b border-black/[0.06] px-6 py-4 flex items-center justify-between sticky top-0 z-20 bg-white/95 backdrop-blur">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center font-bold text-sm text-white">S</div>
          <span className="text-[#1a1a18] font-semibold">Standout</span>
        </Link>
        <SocialLinks size="sm" />
      </nav>

      {/* Mobile section nav */}
      <MBAPlaybookMobileNav />

      {/* Page body */}
      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 border-r border-black/[0.06]">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto px-4 py-8">
            <p className="text-xs text-[#a39e98] uppercase tracking-widest font-medium mb-4 px-3">
              MBA Standout
            </p>
            <MBAPlaybookSidebar />
            <div className="mt-8 px-3">
              <div className="border-t border-black/[0.06] pt-6">
                <p className="text-xs text-[#a39e98] leading-relaxed">
                  Written by a non-target undergrad who landed four M7 deferred admits. Everything in here is what actually worked for me.
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          <div className="max-w-3xl mx-auto px-6">
            {/* Playbook intro */}
            <div className="py-12 border-b border-black/[0.06] bg-gradient-to-b from-red-50/30 to-transparent">
              <div className="inline-block bg-red-50 border border-red-200 text-red-600 text-xs font-medium px-3 py-1 rounded-full mb-4">
                Written by a non-target who got into Wharton, Booth, Columbia, and MIT
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#1a1a18] mb-4">
                The Deferred MBA Playbook
              </h1>
              <p className="text-[#615d59] leading-relaxed max-w-xl">
                Seven sections. Everything I learned writing four essays to six deferred MBA programs. The actual
                moves that worked, the before-and-after drafts from my own application, and the mistakes I made
                along the way — not generic advice.
              </p>
              <div className="flex flex-wrap gap-6 mt-6">
                {[
                  { label: 'M7 Admits', value: '4' },
                  { label: 'Essays Shared', value: '4' },
                  { label: 'Sections', value: '7' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-red-600">{stat.value}</span>
                    <span className="text-sm text-[#a39e98]">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sections */}
            <MBALandscape />
            <MBATimeline />
            <MBAResume />
            <StoryDiscovery />
            <EssayTypes />
            <AdmissionsVoice />
            <UnderdogEdge />

            {/* Footer */}
            <footer className="border-t border-black/[0.06] py-10">
              <div className="flex flex-col items-center gap-4">
                <SocialLinks />
                <p className="text-[#a39e98] text-xs text-center">
                  MBA Standout. Built for students who have to work twice as hard to get the same shot.
                </p>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
