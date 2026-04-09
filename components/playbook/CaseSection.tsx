import { CASE_STEPS, CASE_TYPES, CASE_FRAMEWORKS, PRACTICE_RESOURCES } from '@/lib/playbook-data';
import InsiderTip from './ui/InsiderTip';
import StepList from './ui/StepList';
import { CaseTypeSelector } from './ui/FrameworkDiagram';
import SectionWrapper from './SectionWrapper';

export default function CaseSection() {
  return (
    <SectionWrapper id="cases" number="06" title="Case Interviews">
      <p className="text-[#615d59] leading-relaxed -mt-4">
        Cases test analytical skills, business acumen, communication, and structured thinking.
        This is the differentiator between good and great candidates, and where non-targets lose if they start late.
      </p>

      {/* The 8-step process */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-2">The 8-Step Case Process</h3>
        <p className="text-sm text-[#615d59] mb-5">Every case follows the same structure. Learn it cold.</p>
        <StepList steps={CASE_STEPS} />
      </div>

      {/* MECE callout */}
      <InsiderTip label="MECE: the framework for your framework">
        <p className="mb-2">
          Every issue tree must be <strong className="text-[#1a1a18]">Mutually Exclusive, Collectively Exhaustive</strong>.
          No overlap between buckets. Nothing missing from the picture.
        </p>
        <p className="text-xs text-[#615d59]">
          Common buckets: Revenue vs. Cost, Internal vs. External, Short-term vs. Long-term.
          Don&apos;t use generic frameworks verbatim. Customize them to the case.
        </p>
      </InsiderTip>

      {/* Case types with interactive frameworks */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Common Case Types</h3>
        <CaseTypeSelector caseTypes={CASE_TYPES} frameworks={CASE_FRAMEWORKS} />
      </div>

      {/* Practice resources */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Practice Resources</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {PRACTICE_RESOURCES.map((group) => (
            <div key={group.label} className="bg-white shadow-sm border border-black/[0.06] rounded-xl p-4">
              <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-3">{group.label}</p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.name}>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-red-600 hover:text-red-500 transition-colors underline underline-offset-2"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <span className="text-sm text-[#615d59]">{item.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 90-day rule - second mention, more urgent */}
      <InsiderTip label="The non-target truth about case prep" variant="key">
        <p className="mb-2">
          <strong className="text-[#1a1a18]">Start 90 days out. Case every single day, 2-3 hours.</strong>
        </p>
        <p>
          Most non-target students get interviews through networking, then lose them because they started
          prepping the week before. The students who win put in the reps. It&apos;s a skill, not a talent.
          Get a live partner. Practice out loud. Don&apos;t just read frameworks. Execute them under pressure.
        </p>
      </InsiderTip>
    </SectionWrapper>
  );
}
