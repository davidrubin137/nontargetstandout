import { RECRUITER_CRITERIA, RESUME_SECTIONS, BULLET_EXAMPLES } from '@/lib/playbook-data';
import InsiderTip from './ui/InsiderTip';
import HoverCard from './ui/HoverCard';
import SectionWrapper from './SectionWrapper';

export default function ResumeSection() {
  return (
    <SectionWrapper id="resume" number="03" title="Resume">
      {/* The hard truth */}
      <InsiderTip label="The hard truth non-targets need to hear">
        <p>
          A great resume from a non-target school will not get you a consulting interview on its own.
          Networking and referrals are almost always required to get your resume seen at all.
          Build the resume in parallel with networking, not instead of it.
        </p>
      </InsiderTip>

      {/* What recruiters look for */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">What Recruiters Are Looking For</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          {RECRUITER_CRITERIA.map((item) => (
            <HoverCard key={item.label} className="p-4">
              <p className="text-sm font-semibold text-[#1a1a18] mb-2">{item.label}</p>
              <p className="text-sm text-[#615d59] leading-relaxed">{item.detail}</p>
            </HoverCard>
          ))}
        </div>
        <p className="text-sm text-[#a39e98] mt-3">
          Consulting requires no specific background. Demonstrating these traits and impact is more important than technical expertise.
        </p>
      </div>

      {/* Resume sections */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Resume Sections</h3>
        <div className="space-y-2">
          {RESUME_SECTIONS.map((section, i) => (
            <div key={section.label} className="flex gap-4 bg-white shadow-sm border border-black/[0.06] rounded-xl p-4">
              <span className="text-red-600 font-bold text-sm w-5 shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-sm font-semibold text-[#1a1a18] mb-1">{section.label}</p>
                <p className="text-sm text-[#615d59] leading-relaxed">{section.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-[#a39e98] mt-3">
          Use the Mergers &amp; Inquisitions or Penn Consulting template. Standard, serious, not crowded.
        </p>
      </div>

      {/* XYZ Bullet Formula */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">The Bullet Formula</h3>
        <div className="bg-white shadow-sm border border-black/[0.06] rounded-xl p-5 mb-4">
          <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-3">The Formula</p>
          <div className="flex flex-wrap items-center gap-2 text-sm font-mono">
            <span className="px-2 py-1 bg-red-50 border border-red-200 rounded text-red-600">[Action Verb]</span>
            <span className="text-[#615d59]">[A]</span>
            <span className="text-[#a39e98]">by doing</span>
            <span className="px-2 py-1 bg-red-50 border border-red-200 rounded text-red-600">[B]</span>
            <span className="text-[#a39e98]">, resulting in</span>
            <span className="px-2 py-1 bg-red-50 border border-red-200 rounded text-red-600">[C]</span>
          </div>
          <p className="text-xs text-[#a39e98] mt-3">Every bullet needs a result. Quantify whenever possible: time savings, cost savings, revenue, efficiency gains.</p>
        </div>

        <p className="text-sm font-semibold text-[#1a1a18] mb-3">Real examples:</p>
        <div className="bg-[#f8f7f5] border border-black/[0.06] rounded-xl overflow-hidden">
          {BULLET_EXAMPLES.map((bullet, i) => (
            <div key={i} className={`px-5 py-4 font-mono text-sm text-[#615d59] leading-relaxed ${i > 0 ? 'border-t border-black/[0.06]' : ''}`}>
              <span className="text-red-600 mr-2">→</span>
              {bullet}
            </div>
          ))}
        </div>
      </div>

      {/* Framing non-business experience */}
      <InsiderTip label="Framing non-business experience">
        <p>
          Focus on consulting-related skills: problem-solving, data analysis, synthesis, process improvement.
          Avoid technical jargon. Emphasize transferable business impact. A research project, athletic leadership,
          or military experience can all be framed to show the three things recruiters care about.
        </p>
      </InsiderTip>
    </SectionWrapper>
  );
}
