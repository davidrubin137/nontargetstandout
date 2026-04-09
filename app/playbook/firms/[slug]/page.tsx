import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getFirmBySlug, FIRM_PROFILES } from '@/lib/firm-data';

export function generateStaticParams() {
  return FIRM_PROFILES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const firm = getFirmBySlug(slug);
  if (!firm) return {};
  return {
    title: `${firm.name} | NonTargetStandOut`,
    description: firm.tagline,
  };
}

export default async function FirmPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const firm = getFirmBySlug(slug);
  if (!firm) notFound();

  const tierColor =
    firm.tier === 'MBB'
      ? 'text-red-600 border-red-200 bg-red-50'
      : 'text-[#615d59] border-black/[0.06] bg-[#f8f7f5]';

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-black/[0.06] px-6 py-4 flex items-center gap-4 sticky top-0 z-20 bg-white/95 backdrop-blur">
        <Link href="/playbook#overview" className="text-[#a39e98] hover:text-[#615d59] text-sm transition-colors">
          ← Back to Playbook
        </Link>
        <span className="text-[#a39e98]">/</span>
        <span className="text-[#615d59] text-sm">{firm.name}</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-4 ${tierColor}`}>
            {firm.tier}
          </span>
          <h1 className="text-4xl font-bold text-[#1a1a18] mb-3">{firm.name}</h1>
          <p className="text-xl text-[#615d59] leading-relaxed">{firm.tagline}</p>
          {(firm.about.size || firm.about.headquartered) && (
            <div className="flex flex-wrap gap-4 mt-4">
              {firm.about.size && (
                <span className="text-sm text-[#615d59]">
                  <span className="text-[#a39e98] mr-1">Size</span> {firm.about.size}
                </span>
              )}
              {firm.about.headquartered && (
                <span className="text-sm text-[#615d59]">
                  <span className="text-[#a39e98] mr-1">HQ</span> {firm.about.headquartered}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Sections */}
        <div className="space-y-10">

          {/* About */}
          <section>
            <h2 className="text-xs text-red-600 font-bold uppercase tracking-widest mb-4">About</h2>
            <p className="text-[#615d59] leading-relaxed mb-4">{firm.about.overview}</p>
            {firm.about.notableFor && firm.about.notableFor.length > 0 && (
              <div className="bg-[#f8f7f5] border border-black/[0.06] rounded-xl p-4">
                <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-3">Notable for</p>
                <ul className="space-y-2">
                  {firm.about.notableFor.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-[#615d59]">
                      <span className="text-red-600 shrink-0 mt-0.5">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <div className="border-t border-black/[0.06]" />

          {/* Culture */}
          <section>
            <h2 className="text-xs text-red-600 font-bold uppercase tracking-widest mb-4">Culture</h2>
            <p className="text-[#615d59] leading-relaxed mb-4">{firm.culture.summary}</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {firm.culture.traits.map((trait) => (
                <div key={trait} className="flex gap-2 bg-[#f8f7f5] border border-black/[0.06] rounded-lg px-4 py-3 text-sm text-[#615d59]">
                  <span className="text-red-600 shrink-0 mt-0.5">→</span>
                  {trait}
                </div>
              ))}
            </div>
          </section>

          <div className="border-t border-black/[0.06]" />

          {/* What they pride themselves on */}
          <section>
            <h2 className="text-xs text-red-600 font-bold uppercase tracking-widest mb-4">What They Pride Themselves On</h2>
            <p className="text-[#615d59] leading-relaxed mb-4">{firm.pridedOn.summary}</p>
            <div className="space-y-2">
              {firm.pridedOn.points.map((point, i) => (
                <div key={i} className="flex gap-3 border-l-2 border-red-300 pl-4 py-1">
                  <p className="text-sm text-[#615d59] leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="border-t border-black/[0.06]" />

          {/* Interview */}
          <section>
            <h2 className="text-xs text-red-600 font-bold uppercase tracking-widest mb-4">Interview Process</h2>
            <p className="text-[#615d59] leading-relaxed mb-6">{firm.interview.summary}</p>

            {/* Format */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-[#1a1a18] mb-3">Process Overview</p>
              <div className="space-y-2">
                {firm.interview.format.map((step, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="w-5 h-5 rounded-full bg-[#f8f7f5] border border-black/[0.06] flex items-center justify-center text-xs text-[#a39e98] shrink-0 mt-0.5 font-medium">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#615d59] leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Case style */}
            {firm.interview.caseStyle && (
              <div className="mb-6 bg-[#f8f7f5] border border-black/[0.06] rounded-xl p-4">
                <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-2">Case Style</p>
                <p className="text-sm text-[#615d59] leading-relaxed">{firm.interview.caseStyle}</p>
              </div>
            )}

            {/* Tips */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-xs text-red-600 font-bold uppercase tracking-widest mb-3">Insider Tips</p>
              <ul className="space-y-2">
                {firm.interview.tips.map((tip) => (
                  <li key={tip} className="flex gap-2 text-sm text-[#615d59]">
                    <span className="text-red-600 shrink-0 mt-0.5">→</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </section>

        </div>

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-black/[0.06]">
          <Link
            href="/playbook#overview"
            className="text-sm text-[#a39e98] hover:text-[#1a1a18] transition-colors"
          >
            ← Back to the full playbook
          </Link>
        </div>
      </div>
    </div>
  );
}
