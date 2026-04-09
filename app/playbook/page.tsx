import Link from 'next/link';
import { PlaybookSidebar, PlaybookMobileNav } from '@/components/playbook/PlaybookNav';
import ProgressBar from '@/components/playbook/ui/ProgressBar';
import SocialLinks from '@/components/SocialLinks';
import IndustryOverview from '@/components/playbook/IndustryOverview';
import RecruitingTimeline from '@/components/playbook/RecruitingTimeline';
import ResumeSection from '@/components/playbook/ResumeSection';
import NetworkingSection from '@/components/playbook/NetworkingSection';
import BehavioralSection from '@/components/playbook/BehavioralSection';
import CaseSection from '@/components/playbook/CaseSection';
import UnfairAdvantages from '@/components/playbook/UnfairAdvantages';

export const metadata = {
  title: 'The Playbook | NonTargetStandOut',
  description: 'The consulting recruiting playbook that landed MBB, Tier 2, and Boutique from a non-target school.',
};

export default function PlaybookPage() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a18]">
      <ProgressBar />
      {/* Top nav */}
      <nav className="border-b border-black/[0.06] px-6 py-4 flex items-center justify-between sticky top-0 z-20 bg-white/95 backdrop-blur">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center font-bold text-sm text-white">N</div>
          <span className="text-[#1a1a18] font-semibold">NonTargetStandOut</span>
        </Link>
        <SocialLinks size="sm" />
      </nav>

      {/* Mobile section nav */}
      <PlaybookMobileNav />

      {/* Page body */}
      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 border-r border-black/[0.06]">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto px-4 py-8">
            <p className="text-xs text-[#a39e98] uppercase tracking-widest font-medium mb-4 px-3">
              The Playbook
            </p>
            <PlaybookSidebar />
            <div className="mt-8 px-3">
              <div className="border-t border-black/[0.06] pt-6">
                <p className="text-xs text-[#a39e98] leading-relaxed">
                  Built on the exact strategy that landed MBB, Tier 2, and Boutique from a non-target school.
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
                Built by a non-target who landed offers at MBB, Tier 2, and boutique
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#1a1a18] mb-4">
                The Consulting Recruiting Playbook
              </h1>
              <p className="text-[#615d59] leading-relaxed max-w-xl">
                Seven sections. Everything you need to go from non-target to offer.
                Networking, resume, behavioral, and case. The exact strategy, not general advice.
              </p>
              <div className="flex flex-wrap gap-6 mt-6">
                {[
                  { label: 'Sections', value: '7' },
                  { label: 'Firm Profiles', value: '25' },
                  { label: 'Case Frameworks', value: '6' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-red-600">{stat.value}</span>
                    <span className="text-sm text-[#a39e98]">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sections */}
            <IndustryOverview />
            <RecruitingTimeline />
            <ResumeSection />
            <NetworkingSection />
            <BehavioralSection />
            <CaseSection />
            <UnfairAdvantages />

            {/* Footer */}
            <footer className="border-t border-black/[0.06] py-10">
              <div className="flex flex-col items-center gap-4">
                <SocialLinks />
                <p className="text-[#a39e98] text-xs text-center">
                  NonTargetStandOut. Built for students who have to work twice as hard to get the same shot.
                </p>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
