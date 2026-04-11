import { ESSAY_TYPES, REVISION_LESSONS } from '@/lib/mba-playbook-data';
import SectionWrapper from '../playbook/SectionWrapper';
import InsiderTip from '../playbook/ui/InsiderTip';
import HoverCard from '../playbook/ui/HoverCard';

export default function EssayTypes() {
  return (
    <SectionWrapper id="essays" number="05" title="The Four Essays">
      <div>
        <p className="text-[#615d59] leading-relaxed">
          Every deferred MBA application asks for some combination of four essays. Each one is doing a different
          job and answering a different hidden question. Below is how I thought about each — how I approached it,
          what I changed between drafts, and the mistakes I actually made in my own first drafts.
        </p>
      </div>

      {/* The four essay types */}
      <div className="space-y-6">
        {ESSAY_TYPES.map((essay) => (
          <div
            key={essay.id}
            className="rounded-xl border border-black/[0.06] bg-white shadow-sm overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-black/[0.06] bg-gradient-to-b from-red-50/40 to-transparent">
              <h3 className="text-lg font-bold text-[#1a1a18]">{essay.label}</h3>
              <p className="text-sm text-[#615d59] mt-1 italic">{essay.promptExample}</p>
            </div>

            <div className="px-6 py-5 space-y-5">
              {/* Hidden ask */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-1.5">What it is really asking</p>
                <p className="text-sm text-[#1a1a18] leading-relaxed">{essay.hiddenAsk}</p>
              </div>

              {/* How I approached it */}
              <div className="rounded-lg bg-[#f8f7f5] border border-black/[0.06] p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#615d59] mb-1.5">How I approached it</p>
                <p className="text-sm text-[#1a1a18] leading-relaxed">{essay.howIApproachedIt}</p>
              </div>

              {/* Structure moves */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#615d59] mb-2">Structure moves</p>
                <ul className="space-y-2">
                  {essay.structureMoves.map((move, i) => (
                    <li key={i} className="text-sm text-[#615d59] flex gap-2 leading-relaxed">
                      <span className="text-red-600 mt-0.5 shrink-0">→</span>
                      <span>{move}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mistakes I made */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#615d59] mb-2">Mistakes I made</p>
                <ul className="space-y-2">
                  {essay.mistakesIMade.map((mistake, i) => (
                    <li key={i} className="text-sm text-[#615d59] flex gap-2 leading-relaxed">
                      <span className="text-red-600 mt-0.5 shrink-0">✕</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Real before/after revisions from my own essays */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-2">My actual revisions</h3>
        <p className="text-sm text-[#a39e98] mb-4">
          Real before-and-after excerpts from the essays that got me in. These are the revisions that taught me what
          actually moves the needle.
        </p>
        <div className="space-y-5">
          {REVISION_LESSONS.map((lesson, i) => (
            <HoverCard key={i} className="overflow-hidden">
              <div className="px-5 py-3 border-b border-black/[0.06] bg-[#f8f7f5]">
                <p className="text-xs font-bold uppercase tracking-widest text-red-600">{lesson.essay}</p>
              </div>
              <div className="divide-y divide-black/[0.06]">
                <div className="px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#a39e98] mb-2">First draft</p>
                  <p className="text-sm text-[#615d59] italic leading-relaxed whitespace-pre-line">{lesson.beforeText}</p>
                </div>
                <div className="px-5 py-4 bg-green-50/30">
                  <p className="text-xs font-bold uppercase tracking-widest text-green-700 mb-2">Final version</p>
                  <p className="text-sm text-[#1a1a18] leading-relaxed whitespace-pre-line">{lesson.afterText}</p>
                </div>
                <div className="px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#a39e98] mb-1">What I changed</p>
                  <p className="text-sm text-[#615d59] leading-relaxed mb-3">{lesson.whatIChanged}</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#a39e98] mb-1">Why it mattered</p>
                  <p className="text-sm text-[#615d59] leading-relaxed">{lesson.whyItMattered}</p>
                </div>
              </div>
            </HoverCard>
          ))}
        </div>
      </div>

      <InsiderTip label="Cross-essay check I ran before submitting">
        <p>
          Before submitting to any school, I laid all four essays side by side and asked: does each one do a
          different job? Does the personal essay reveal something the goals essay does not? Does the contribution
          essay propose something only I can bring? Do they contradict each other anywhere? Overlap is the most
          common way applicants waste their essay real estate — they accidentally answer the same question twice.
        </p>
      </InsiderTip>
    </SectionWrapper>
  );
}
