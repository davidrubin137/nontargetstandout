import Link from 'next/link';
import { FIRM_TIERS, WHY_CONSULTING } from '@/lib/playbook-data';
import { FIRM_NAME_TO_SLUG } from '@/lib/firm-data';
import InsiderTip from './ui/InsiderTip';
import HoverCard from './ui/HoverCard';
import SectionWrapper from './SectionWrapper';

export default function IndustryOverview() {
  return (
    <SectionWrapper id="overview" number="01" title="Industry Overview">
      {/* Why consulting */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Why Consulting?</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {WHY_CONSULTING.map((item) => (
            <HoverCard key={item.label} className="p-4">
              <p className="text-sm font-semibold text-[#1a1a18] mb-1">{item.label}</p>
              <p className="text-sm text-[#615d59] leading-relaxed">{item.detail}</p>
            </HoverCard>
          ))}
        </div>
      </div>

      {/* What consulting is */}
      <InsiderTip label="What consultants actually do">
        <p>
          Provide expert advice to businesses: diagnosing root causes, solving problems, and recommending action.
          Consultants work on 3-6 projects per year, 8-12 weeks each for strategy, 3-6 months for implementation.
          About 80% of time is project work, 20% is business development.
        </p>
      </InsiderTip>

      {/* Firm tiers */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">The Firm Landscape</h3>
        <div className="space-y-3">
          {FIRM_TIERS.map((tier) => (
            <div
              key={tier.tier}
              className={`rounded-xl border p-4 ${
                tier.highlight
                  ? 'border-red-200 bg-red-50'
                  : 'bg-white shadow-sm border border-black/[0.06]'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <p className={`font-semibold text-sm ${tier.highlight ? 'text-red-600' : 'text-[#1a1a18]'}`}>
                  {tier.tier}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tier.firms.map((firm) => {
                  const slug = FIRM_NAME_TO_SLUG[firm];
                  return slug ? (
                    <Link
                      key={firm}
                      href={`/playbook/firms/${slug}`}
                      className="px-2 py-0.5 bg-[#f8f7f5] border border-black/[0.06] rounded-full text-xs text-[#615d59] hover:border-red-300 hover:text-[#1a1a18] transition-colors"
                    >
                      {firm}
                    </Link>
                  ) : (
                    <span
                      key={firm}
                      className="px-2 py-0.5 bg-[#f8f7f5] border border-black/[0.06] rounded-full text-xs text-[#615d59]"
                    >
                      {firm}
                    </span>
                  );
                })}
              </div>
              <p className="text-xs text-[#a39e98]">{tier.focus}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Generalist vs specialist */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Generalist vs. Specialist</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <HoverCard className="p-4">
            <p className="text-sm font-semibold text-[#1a1a18] mb-2">Generalist Firms</p>
            <p className="text-xs text-[#a39e98] uppercase tracking-wide mb-2">MBB, Oliver Wyman, Kearney</p>
            <ul className="space-y-1">
              {['Work across industries, show breadth', 'Problem-solving skills valued above sector expertise', 'Strong academic background + leadership matters most'].map((item) => (
                <li key={item} className="text-sm text-[#615d59] flex gap-2">
                  <span className="text-red-600 mt-0.5 shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </HoverCard>
          <HoverCard className="p-4">
            <p className="text-sm font-semibold text-[#1a1a18] mb-2">Specialist Firms</p>
            <p className="text-xs text-[#a39e98] uppercase tracking-wide mb-2">ZS, ClearView, Stax, Guidehouse</p>
            <ul className="space-y-1">
              {['Deep vertical expertise required', 'Resume should tell a coherent industry story', 'Relevant internships and coursework are table stakes'].map((item) => (
                <li key={item} className="text-sm text-[#615d59] flex gap-2">
                  <span className="text-red-600 mt-0.5 shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </HoverCard>
        </div>
      </div>
    </SectionWrapper>
  );
}
