import SectionWrapper from '../playbook/SectionWrapper';
import HoverCard from '../playbook/ui/HoverCard';
import InsiderTip from '../playbook/ui/InsiderTip';

const RESUME_DIFFERENCES = [
  {
    label: 'Recruiting resume leads with what you did. Deferred MBA resume leads with what you caused.',
    detail:
      'Adcoms care about outcomes, not activities. "Led a team of four" is weak. "Launched a product that drove 15% of revenue in its first quarter" is strong. Every bullet should answer "so what."',
  },
  {
    label: 'Leadership beats analytical chops.',
    detail:
      'Recruiting resumes reward tight analytical stories — case interviews are about precision. Deferred MBA resumes reward visible leadership: did you start something, own something, push an organization forward? If your bullets read like an analyst brag sheet, rewrite them to surface the leadership angle.',
  },
  {
    label: 'Non-work leadership counts as much as work.',
    detail:
      'For deferred applicants, your highest-impact role is often extracurricular. I ran a bioethics club and a consulting club — those got real estate on my MBA resume equal to my best internship. Adcoms want leaders, not resumes.',
  },
  {
    label: 'Academic recognitions matter more here than in recruiting.',
    detail:
      'Phi Beta Kappa, dean\'s list, academic scholarships — recruiters skim these. Adcoms read them carefully. This is the one place where GPA proxies like honors actually move the needle.',
  },
  {
    label: 'Cut the consulting-interview filler.',
    detail:
      'Phrases like "leveraged quantitative analysis" and "drove cross-functional collaboration" are padding. They tell an adcom nothing. Strip them and replace with the specific action and the specific outcome.',
  },
];

const RESUME_SCAN_POINTS = [
  'What outcomes can this person point to?',
  'Is there visible leadership, or only execution?',
  'Are the extracurriculars substantive, or checkbox activities?',
  'Does the trajectory make sense — and is it going somewhere?',
  'Is there anything here I have not seen a thousand times already?',
];

export default function MBAResume() {
  return (
    <SectionWrapper id="resume" number="03" title="The Deferred MBA Resume">
      <div>
        <p className="text-[#615d59] leading-relaxed">
          The resume you used for recruiting is not the resume you submit to a deferred MBA program. They are
          different tools optimized for different readers. Below is how I rebuilt mine — and what I now know adcoms
          are actually scanning for in 90 seconds.
        </p>
      </div>

      <InsiderTip label="The 90-second scan">
        <p>
          Adcoms spend about 90 seconds on a resume before deciding whether to read your essays carefully or
          skim them. Every bullet on the page is competing for attention during that 90 seconds. If a bullet does
          not earn its place, cut it.
        </p>
      </InsiderTip>

      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">What changes from a recruiting resume</h3>
        <div className="space-y-3">
          {RESUME_DIFFERENCES.map((item, i) => (
            <HoverCard key={i} className="p-5">
              <p className="text-sm font-semibold text-[#1a1a18] mb-1">{item.label}</p>
              <p className="text-sm text-[#615d59] leading-relaxed">{item.detail}</p>
            </HoverCard>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-4">What adcoms are actually scanning for</h3>
        <div className="rounded-xl border border-black/[0.06] bg-[#f8f7f5] p-5">
          <ul className="space-y-3">
            {RESUME_SCAN_POINTS.map((point, i) => (
              <li key={i} className="text-sm text-[#1a1a18] flex gap-3 leading-relaxed">
                <span className="text-red-600 font-bold tabular-nums shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <InsiderTip label="My actual deferred MBA resume">
        <p>
          I will be dropping the exact resume I used — with bullets annotated to show what each one was doing
          strategically — in an update to this playbook. If you are on the email list, you will get it first.
        </p>
      </InsiderTip>
    </SectionWrapper>
  );
}
