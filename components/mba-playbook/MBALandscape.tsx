import { MBA_SCHOOLS, APPLICANT_PROFILES, LANDSCAPE_TRUTHS, MBASchool } from '@/lib/mba-playbook-data';
import HoverCard from '../playbook/ui/HoverCard';
import InsiderTip from '../playbook/ui/InsiderTip';
import SectionWrapper from '../playbook/SectionWrapper';

const RESULT_BADGES: Record<MBASchool['myResult'], { label: string; className: string }> = {
  admit: { label: 'Admitted', className: 'bg-green-50 border-green-200 text-green-700' },
  'rejected-no-interview': { label: 'Rejected — no interview', className: 'bg-red-50 border-red-200 text-red-600' },
  'rejected-post-interview': { label: 'Rejected — post-interview', className: 'bg-red-50 border-red-200 text-red-600' },
  'did-not-apply': { label: 'Did not apply', className: 'bg-[#f8f7f5] border-black/[0.06] text-[#a39e98]' },
};

export default function MBALandscape() {
  const m7 = MBA_SCHOOLS.filter((s) => s.cluster === 'M7');
  const top = MBA_SCHOOLS.filter((s) => s.cluster === 'Top');

  return (
    <SectionWrapper id="landscape" number="01" title="The Deferred MBA Landscape">
      {/* Landscape truths */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">What you need to know going in</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {LANDSCAPE_TRUTHS.map((item) => (
            <HoverCard key={item.label} className="p-4">
              <p className="text-sm font-semibold text-[#1a1a18] mb-1">{item.label}</p>
              <p className="text-sm text-[#615d59] leading-relaxed">{item.detail}</p>
            </HoverCard>
          ))}
        </div>
      </div>

      {/* What deferred actually is */}
      <InsiderTip label="What a deferred admit actually buys you">
        <p>
          A deferred admit locks in your MBA seat 2–5 years before you matriculate. The real value is not the
          credential — it is the optionality. You can take risks at a startup, join a small firm, or try something
          unconventional early in your career knowing the MBA is already in the bag. The applicant pool self-selects
          for strong academics, so the essays end up doing more of the work than your resume.
        </p>
      </InsiderTip>

      {/* M7 schools */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-1">M7 Deferred Programs</h3>
        <p className="text-sm text-[#a39e98] mb-4">My actual results are on every card. Four admits, two rejections, one I did not apply to.</p>
        <div className="space-y-3">
          {m7.map((school) => {
            const badge = RESULT_BADGES[school.myResult];
            return (
              <HoverCard key={school.shortName} className="p-5">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <p className="font-semibold text-[#1a1a18]">{school.name}</p>
                    <p className="text-xs text-red-600 font-medium mt-0.5">{school.deferredProgram}</p>
                  </div>
                  <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full border ${badge.className}`}>
                    {badge.label}
                  </span>
                </div>
                <p className="text-sm text-[#615d59] leading-relaxed mb-2">
                  <span className="text-[#1a1a18] font-medium">What they reward: </span>
                  {school.whatTheyReward}
                </p>
                <p className="text-sm text-[#615d59] leading-relaxed">
                  <span className="text-[#1a1a18] font-medium">Signal: </span>
                  {school.signal}
                </p>
                {school.myNote && (
                  <div className="mt-3 pt-3 border-t border-black/[0.06]">
                    <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-1">My note</p>
                    <p className="text-sm text-[#615d59] leading-relaxed italic">{school.myNote}</p>
                  </div>
                )}
              </HoverCard>
            );
          })}
        </div>
      </div>

      {/* Top non-M7 deferred programs */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-1">Other Strong Deferred Programs</h3>
        <p className="text-sm text-[#a39e98] mb-4">I did not apply to these, but they are the other programs worth considering.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {top.map((school) => (
            <HoverCard key={school.shortName} className="p-4">
              <p className="font-semibold text-[#1a1a18]">{school.name}</p>
              <p className="text-xs text-red-600 font-medium mt-0.5 mb-2">{school.deferredProgram}</p>
              <p className="text-xs text-[#615d59] leading-relaxed">{school.whatTheyReward}</p>
            </HoverCard>
          ))}
        </div>
      </div>

      {/* Applicant profiles */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Which kind of deferred applicant are you?</h3>
        <div className="space-y-3">
          {APPLICANT_PROFILES.map((profile) => (
            <div key={profile.label} className="rounded-xl border border-black/[0.06] bg-white shadow-sm p-4">
              <p className="text-sm font-semibold text-[#1a1a18] mb-1">{profile.label}</p>
              <p className="text-sm text-[#615d59] leading-relaxed">{profile.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
