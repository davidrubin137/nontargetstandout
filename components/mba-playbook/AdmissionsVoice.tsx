import { VOICE_OBSERVATIONS } from '@/lib/mba-playbook-data';
import SectionWrapper from '../playbook/SectionWrapper';
import InsiderTip from '../playbook/ui/InsiderTip';

export default function AdmissionsVoice() {
  return (
    <SectionWrapper id="voice" number="06" title="The Admissions Voice">
      <div>
        <p className="text-[#615d59] leading-relaxed">
          These are not style rules from a book. They are patterns I noticed while revising my own drafts — the
          kinds of changes that kept showing up between my first and final versions. Each one has a before and after
          pulled from an actual sentence I wrote and then rewrote.
        </p>
      </div>

      <InsiderTip label="The test I used">
        <p>
          After every revision, I read the sentence out loud. If it sounded like something I would say in a meeting
          (casual, hedging, full of filler), I rewrote it. If it sounded like something I had written on purpose
          (direct, confident, tight), I kept it. Voice is the thing most applicants under-revise because they focus
          on content.
        </p>
      </InsiderTip>

      <div className="space-y-4">
        {VOICE_OBSERVATIONS.map((item, i) => (
          <div
            key={i}
            className="rounded-xl border border-black/[0.06] bg-white shadow-sm overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-black/[0.06] bg-[#f8f7f5]">
              <p className="text-sm font-semibold text-[#1a1a18]">{item.observation}</p>
            </div>
            <div className="divide-y divide-black/[0.06]">
              <div className="px-5 py-3 flex gap-4 items-start">
                <span className="text-xs font-bold uppercase tracking-widest text-red-600 shrink-0 w-16 pt-0.5">Before</span>
                <p className="text-sm text-[#615d59] italic leading-relaxed">{item.myBefore}</p>
              </div>
              <div className="px-5 py-3 flex gap-4 items-start">
                <span className="text-xs font-bold uppercase tracking-widest text-green-700 shrink-0 w-16 pt-0.5">After</span>
                <p className="text-sm text-[#1a1a18] leading-relaxed">{item.myAfter}</p>
              </div>
              <div className="px-5 py-3 flex gap-4 items-start bg-red-50/30">
                <span className="text-xs font-bold uppercase tracking-widest text-[#a39e98] shrink-0 w-16 pt-0.5">Why</span>
                <p className="text-sm text-[#615d59] leading-relaxed">{item.whyIChangedIt}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
