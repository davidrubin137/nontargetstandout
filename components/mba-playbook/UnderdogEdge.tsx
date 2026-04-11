import { UNDERDOG_TACTICS, PRINCIPLES } from '@/lib/mba-playbook-data';
import SectionWrapper from '../playbook/SectionWrapper';
import HoverCard from '../playbook/ui/HoverCard';
import InsiderTip from '../playbook/ui/InsiderTip';

export default function UnderdogEdge() {
  const closingPrinciple = PRINCIPLES.find((p) => p.number === '01');

  return (
    <SectionWrapper id="edge" number="07" title="The Underdog Edge">
      <div>
        <p className="text-[#615d59] leading-relaxed">
          I am a Rutgers econ grad. On paper, I look like every other non-target consulting-bro applicant the
          adcoms see a thousand times a season. Four of the six M7 programs I applied to said yes anyway. These are
          the moves that were disproportionately important given where I was starting from.
        </p>
      </div>

      <InsiderTip label="The non-target mindset trap">
        <p>
          Every non-target I know fell into the same trap: trying to out-credential the Ivy kids. It never works.
          You cannot beat a Harvard undergrad on raw signals — but you can beat them on specificity, on self-awareness,
          and on how much you actually thought about the essays. Those three things are free. They are also what
          most over-credentialed applicants skip.
        </p>
      </InsiderTip>

      <div className="space-y-4">
        {UNDERDOG_TACTICS.map((tactic) => (
          <HoverCard key={tactic.number} className="p-5">
            <div className="flex items-start gap-4">
              <span className="text-red-600 font-bold text-sm tabular-nums shrink-0 pt-0.5">{tactic.number}</span>
              <div>
                <p className="font-semibold text-[#1a1a18] mb-1">{tactic.title}</p>
                <p className="text-sm text-[#615d59] leading-relaxed">{tactic.body}</p>
              </div>
            </div>
          </HoverCard>
        ))}
      </div>

      {closingPrinciple && (
        <div className="rounded-xl border-2 border-red-300 bg-red-50 p-6">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-2">The thing I wish someone had told me on day one</p>
          <p className="text-lg font-semibold text-[#1a1a18] mb-2">{closingPrinciple.title}</p>
          <p className="text-sm text-[#615d59] leading-relaxed">{closingPrinciple.body}</p>
        </div>
      )}
    </SectionWrapper>
  );
}
