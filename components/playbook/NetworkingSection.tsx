import {
  TWO_TWO_TWO,
  COLD_EMAIL_TEMPLATE,
  CALL_STEPS,
  THANK_YOU_RULES,
  REFERRAL_LINE,
} from '@/lib/playbook-data';
import InsiderTip from './ui/InsiderTip';
import EmailCard from './ui/EmailCard';
import StepList from './ui/StepList';
import HoverCard from './ui/HoverCard';
import SectionWrapper from './SectionWrapper';

export default function NetworkingSection() {
  return (
    <SectionWrapper id="networking" number="04" title="Networking">
      <p className="text-[#615d59] leading-relaxed -mt-4">
        This is the most important section in the playbook. Getting an offer is a pipeline:{' '}
        <span className="text-[#1a1a18] font-medium">Connection → Keep Warm → Referral → Crush the Interview</span>.
        Start 3-6 months before you plan to interview.
      </p>

      {/* Volume + finding contacts */}
      <InsiderTip label="The volume target">
        <p>
          Email <strong className="text-[#1a1a18]">20-30 consultants per week</strong>. Track everything in a spreadsheet: name, role, company, contact date, talking points, referral status.
          Use LinkedIn → target company → People tab → search your school. Find emails via email finders or common company templates (firstname.lastname@firm.com).
        </p>
      </InsiderTip>

      {/* 2:2:2 Strategy */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-2">The 2:2:2 Strategy</h3>
        <p className="text-sm text-[#615d59] mb-5">Build confidence before you burn your best connections. Work your way up.</p>
        <div className="grid sm:grid-cols-3 gap-3">
          {TWO_TWO_TWO.map((item) => (
            <HoverCard key={item.label} className="p-4">
              <p className="text-4xl font-bold text-red-600 mb-2">{item.number}</p>
              <p className="text-sm font-semibold text-[#1a1a18] mb-2">{item.label}</p>
              <p className="text-sm text-[#615d59] leading-relaxed">{item.detail}</p>
            </HoverCard>
          ))}
        </div>
        <p className="text-xs text-[#a39e98] mt-3">
          Don&apos;t message more than 2 people at the same level in the same office within 2 weeks. They talk.
          Network in your target city. NYC networking for a California office is wasted effort.
        </p>
      </div>

      {/* Cold Email */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">The Cold Email</h3>
        <EmailCard
          subject={COLD_EMAIL_TEMPLATE.subject}
          body={
            <>
              {COLD_EMAIL_TEMPLATE.body.split('[personalized detail: same school, similar background, whitepaper they wrote, industry they work in, etc.]').map((part, i) => (
                i === 0 ? (
                  <span key={i}>{part}</span>
                ) : (
                  <span key={i}>
                    <span className="bg-amber-100 text-amber-700 rounded px-0.5">[personalized detail: same school, similar background, whitepaper they wrote, industry they work in]</span>
                    {part}
                  </span>
                )
              ))}
            </>
          }
        />
        <p className="text-xs text-[#a39e98] mt-3 italic">{COLD_EMAIL_TEMPLATE.hookNote}</p>
      </div>

      {/* Partner whitepaper tactic */}
      <InsiderTip label="The secret weapon: Partner outreach" variant="key">
        <p className="mb-2">
          Find whitepapers, thought leadership, or articles the Partner has published on the firm&apos;s website.
          Reference them <em>specifically</em> in your email, not just &quot;I read your whitepaper&quot; but a pointed question about a specific point they made.
        </p>
        <div className="mt-3 bg-[#f8f7f5] border border-black/[0.06] rounded-lg px-4 py-3 font-mono text-xs text-[#615d59] leading-relaxed">
          &quot;I read your recent whitepaper on embedded finance and found your point about [X] particularly compelling given [reason]. I&apos;d love to hear how you think about [follow-up question]...&quot;
        </div>
        <p className="text-xs mt-2">This gets Partner responses when generic messages get ignored.</p>
      </InsiderTip>

      {/* Follow up rules */}
      <div className="bg-[#f8f7f5] border border-black/[0.06] rounded-xl p-4">
        <p className="text-sm font-semibold text-[#1a1a18] mb-2">Follow-Up Rules</p>
        <ul className="space-y-1.5">
          {['Follow up once after 1 week if no response', 'Stop after 2 follow-ups over 2 weeks. Don\'t over-pester', 'Keep it brief, one sentence referencing your original email'].map((rule) => (
            <li key={rule} className="text-sm text-[#615d59] flex gap-2">
              <span className="text-red-600 mt-0.5 shrink-0">→</span>
              {rule}
            </li>
          ))}
        </ul>
      </div>

      {/* Informational Call */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">The Informational Call</h3>
        <p className="text-sm text-[#615d59] mb-5">Four-part structure. Don&apos;t freestyle it. Have a plan walking in.</p>
        <StepList steps={CALL_STEPS} />
      </div>

      {/* Thank you email */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Thank You Email</h3>
        <p className="text-sm text-[#615d59] mb-4">Send within 24 hours. Every time. No exceptions.</p>
        <div className="space-y-2">
          {THANK_YOU_RULES.map((rule) => (
            <div key={rule} className="flex gap-3 items-start">
              <span className="text-red-600 text-sm mt-0.5 shrink-0">→</span>
              <span className="text-sm text-[#615d59]">{rule}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Keeping it warm */}
      <InsiderTip label="Keeping it warm">
        <p>
          Reconnect every 1-2 months. Update them on your life: new internship, what you&apos;re working on,
          something from your last conversation. Show forward momentum. Holiday emails work well.
          You want to be top of mind when recruiting season hits.
        </p>
      </InsiderTip>

      {/* Getting the referral */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">Getting the Referral</h3>
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'Target', detail: 'Manager or above. 1-2 prior calls. Warm relationship. Right office.' },
              { label: 'Timing', detail: 'Reach out 4-6 weeks before applying. Ask on a call, not just by email.' },
            ].map((item) => (
              <HoverCard key={item.label} className="p-4">
                <p className="text-xs text-[#a39e98] uppercase tracking-wide font-medium mb-1">{item.label}</p>
                <p className="text-sm text-[#615d59]">{item.detail}</p>
              </HoverCard>
            ))}
          </div>

          <InsiderTip label="The exact line to use" variant="key">
            <p className="font-mono text-sm">{REFERRAL_LINE}</p>
            <p className="mt-2 text-xs">
              Don&apos;t say &quot;Can you refer me?&quot; directly. Ask if they can help get your application seen.
              Then follow up offline: thank them, attach your resume, confirm the referral happened.
            </p>
          </InsiderTip>
        </div>
      </div>
    </SectionWrapper>
  );
}
