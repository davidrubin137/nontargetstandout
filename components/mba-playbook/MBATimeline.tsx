import { APPLICATION_TIMELINE } from '@/lib/mba-playbook-data';
import SectionWrapper from '../playbook/SectionWrapper';
import InsiderTip from '../playbook/ui/InsiderTip';

export default function MBATimeline() {
  return (
    <SectionWrapper id="timeline" number="02" title="Application Timeline">
      <div>
        <p className="text-[#615d59] leading-relaxed">
          Deferred deadlines are scattered across the calendar. Some programs close in late summer, some do not
          open until spring. This is the timeline I ran — anchored to senior year, with the heavy lifting
          front-loaded into summer before the fall semester got loud.
        </p>
      </div>

      <InsiderTip label="The only hard rule on timing">
        <p>
          Know every deadline for every school you are applying to before you write a word. Deferred deadlines are
          not aligned across programs — I have seen applicants miss admissions cycles because they assumed everyone
          used the same calendar. They do not.
        </p>
      </InsiderTip>

      <div className="relative">
        <div className="absolute left-4 top-3 bottom-3 w-px bg-red-200" aria-hidden="true" />
        <div className="space-y-6">
          {APPLICATION_TIMELINE.map((phase, i) => (
            <div key={phase.phase} className="relative pl-12">
              <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs tabular-nums shadow-sm">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="rounded-xl border border-black/[0.06] bg-white shadow-sm p-5">
                <div className="flex items-baseline justify-between gap-4 mb-1 flex-wrap">
                  <h3 className="font-semibold text-[#1a1a18]">{phase.phase}</h3>
                  <p className="text-xs text-red-600 font-medium">{phase.months}</p>
                </div>
                <ul className="mt-3 space-y-2">
                  {phase.actions.map((action, j) => (
                    <li key={j} className="text-sm text-[#615d59] flex gap-2 leading-relaxed">
                      <span className="text-red-600 mt-0.5 shrink-0">→</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
