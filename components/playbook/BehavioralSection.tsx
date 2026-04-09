import {
  TMAY_STEPS,
  WHY_CONSULTING_STRUCTURE,
  WHY_FIRM_STRUCTURE,
  STAR_BLOCKS,
  BEHAVIORAL_TIPS,
} from '@/lib/playbook-data';
import InsiderTip from './ui/InsiderTip';
import StepList from './ui/StepList';
import HoverCard from './ui/HoverCard';
import SectionWrapper from './SectionWrapper';

export default function BehavioralSection() {
  return (
    <SectionWrapper id="behavioral" number="05" title="Behavioral Interviews">
      {/* Airport Test */}
      <InsiderTip label="The airport test">
        <p>
          Interviewers are asking one question the entire behavioral: <strong className="text-[#1a1a18]">&quot;Can I spend 10+ hours with this person on a plane?&quot;</strong>{' '}
          Client-facing skills, cultural fit, and genuine enthusiasm matter as much as the stories themselves.
          Show up as someone people want to work with.
        </p>
      </InsiderTip>

      {/* TMAY */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-2">Tell Me About Yourself (TMAY)</h3>
        <p className="text-sm text-[#615d59] mb-5">
          Your most important 90 seconds. This sets the tone for the entire interview.
          Memorize the structure, not a script. It needs to sound natural.
        </p>
        <StepList steps={TMAY_STEPS} />
      </div>

      {/* Why Consulting + Why Firm */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Why Consulting / Why This Firm</h3>
        <p className="text-sm text-[#615d59] mb-5">
          These are scripted questions with wrong answers. Generic responses kill your chances.
          Every reason needs to be personal and specific.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-3">Why Consulting: 60-90 seconds</p>
            <StepList steps={WHY_CONSULTING_STRUCTURE} />
          </div>
          <div>
            <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-3">Why This Firm: 60-90 seconds</p>
            <StepList steps={WHY_FIRM_STRUCTURE} />
          </div>
        </div>
        <InsiderTip label="What &quot;firm-specific&quot; actually means">
          <p>
            Real conversations with people at the firm. Specific practice areas you researched.
            A project they worked on. A thought piece a Partner wrote. Not &quot;I love your culture&quot; or &quot;you work with great clients.&quot;
            Those answers are generic and interviewers hear them 20 times a day.
          </p>
        </InsiderTip>
      </div>

      {/* STAR Method */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">STAR Method for Story Questions</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {STAR_BLOCKS.map((block) => (
            <HoverCard key={block.label} className="p-4">
              <p className="text-red-600 font-bold text-lg mb-1">{block.label[0]}</p>
              <p className="text-sm font-semibold text-[#1a1a18] mb-1">{block.label}</p>
              <p className="text-xs text-[#615d59] leading-relaxed mb-2">{block.description}</p>
              <p className="text-xs text-[#a39e98] italic">{block.prompt}</p>
            </HoverCard>
          ))}
        </div>
      </div>

      {/* Behavioral tips */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Tips That Actually Matter</h3>
        <div className="space-y-3">
          {BEHAVIORAL_TIPS.map((item, i) => (
            <div
              key={item.tip}
              className={`flex gap-4 rounded-xl border p-4 ${i === 0 ? 'border-red-200 bg-red-50' : 'border-black/[0.06] bg-white shadow-sm'}`}
            >
              <span className="text-red-600 font-bold text-sm w-5 shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className={`text-sm font-semibold mb-1 ${i === 0 ? 'text-red-600' : 'text-[#1a1a18]'}`}>{item.tip}</p>
                <p className="text-sm text-[#615d59] leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
