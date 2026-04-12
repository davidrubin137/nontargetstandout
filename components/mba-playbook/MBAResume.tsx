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
      'Recruiting resumes reward tight analytical stories. Deferred MBA resumes reward visible leadership: did you start something, own something, push an organization forward? If your bullets read like an analyst brag sheet, rewrite them to surface the leadership angle.',
  },
  {
    label: 'Non-work leadership counts as much as work.',
    detail:
      'For deferred applicants, your highest-impact role is often extracurricular. I ran the Rutgers Consulting Group and the Bioethics Society. Those got real estate on my MBA resume equal to my best internship. Adcoms want leaders, not resumes.',
  },
  {
    label: 'Academic recognitions matter more here than in recruiting.',
    detail:
      'Dean\'s list, merit scholarships, case competition wins. Recruiters skim these. Adcoms read them carefully. My 4.0, Presidential Scholarship, and KPMG case win all earned prominent placement.',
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
  'Does the trajectory make sense, and is it going somewhere?',
  'Is there anything here I have not seen a thousand times already?',
];

type ResumeEntry = {
  org: string;
  orgDetail?: string;
  location: string;
  role: string;
  dates: string;
  bullets: string[];
  annotation?: string;
};

const EDUCATION = {
  school: 'Rutgers University Honors College',
  location: 'New Brunswick, NJ',
  degree: 'B.A. in Economics, Minor in Chemistry',
  date: 'May 2024',
  highlights: [
    'Cumulative GPA: 4.0/4.0',
    'Dean\'s List, Rutgers University Presidential Scholarship (Top 1% of Class), Chancellor\'s Leadership Award',
    'KPMG 2023 Financial Services Case Competition (1st Place), Deloitte 2023 Case Competition (Finalist)',
  ],
};

const EXPERIENCE: ResumeEntry[] = [
  {
    org: 'Oliver Wyman',
    location: 'New York, NY',
    role: 'Incoming Full-Time Consultant, Financial Services',
    dates: 'Starting 2024',
    bullets: [],
    annotation: 'This line alone signals trajectory. Incoming role at a top firm as an undergrad tells adcoms: someone already vetted this person.',
  },
  {
    org: 'Putnam Associates',
    orgDetail: 'Life Sciences Strategy Consulting',
    location: 'Boston, MA',
    role: 'Summer Associate Consultant',
    dates: 'Jun 2023 - Aug 2023',
    bullets: [
      'Developed an end-to-end operational map for the launch of a top PharmaCo\'s novel cancer therapy by synthesizing 30+ client research documents, resulting in the identification and resolution of 50+ knowledge gaps.',
      'Organized a focus group of 10 industry experts to estimate the rate of formulary adoption for a leading PharmaCo\'s pre-launch vaccine, distilling the outputs into implications for Go-To-Market strategy within a $2.8Bn market.',
    ],
    annotation: 'Both bullets lead with the action and land on a measurable outcome. "30+ documents" and "$2.8Bn market" give the reader scale without sounding inflated.',
  },
  {
    org: 'Getinge',
    orgDetail: 'Global Medical Device & Life Science Company',
    location: 'Wayne, NJ',
    role: 'Global Financial Services Intern, Intern Team Captain',
    dates: 'May 2022 - Aug 2022',
    bullets: [
      'Utilized analytics and customer segmentation to proactively identify $148M in high-risk opportunities across existing accounts.',
      'Implemented a comprehensive team education strategy, upskilling 60 sales personnel to better target the high-risk accounts.',
      'Automated the generation and distribution of 10+ financing quotes daily, saving an estimated 400 hours annually.',
    ],
    annotation: '"Intern Team Captain" is doing real work here. It signals leadership in a work setting, not just a title. The $148M and 400 hours give adcoms something concrete.',
  },
];

const LEADERSHIP: ResumeEntry[] = [
  {
    org: 'Rutgers Consulting Group',
    location: 'New Brunswick, NJ',
    role: 'President (fast-tracked after 6 months vs. usual 2-3 year tenure)',
    dates: 'Apr 2023 - Present',
    bullets: [
      'Created new Market Research program and expanded existing consulting program, increasing student opportunities by 67%.',
      'Authored a comprehensive consulting career guide for 2,500+ affiliated students.',
    ],
    annotation: 'This is the single most important line on my MBA resume. "Fast-tracked after 6 months" tells the whole leadership story in one parenthetical. Adcoms noticed.',
  },
  {
    org: 'Rutgers Bioethics Society',
    location: 'New Brunswick, NJ',
    role: 'Co-President',
    dates: 'Apr 2021 - Present',
    bullets: [
      'Collaborate with a 5-member team to develop weekly discussions for 70+ club members about current events in healthcare, including new therapies, policy changes, and global health issues.',
    ],
    annotation: 'This gave me the ethical innovation angle for Wharton. The resume line is modest, but it anchored an entire essay arc.',
  },
];

export default function MBAResume() {
  return (
    <SectionWrapper id="resume" number="03" title="The Deferred MBA Resume">
      <div>
        <p className="text-[#615d59] leading-relaxed">
          The resume you used for recruiting is not the resume you submit to a deferred MBA program. They are
          different tools optimized for different readers. Below is how I rebuilt mine, what I now know adcoms
          are actually scanning for in 90 seconds, and the annotated version of the exact resume I submitted.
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

      {/* Actual resume */}
      <div>
        <h3 className="text-xl font-semibold text-[#1a1a18] mb-2">My actual deferred MBA resume</h3>
        <p className="text-sm text-[#a39e98] mb-6">
          This is the resume I submitted to Wharton, Booth, Columbia, and MIT. Every bullet is annotated
          with what it was doing strategically.
        </p>

        {/* Education */}
        <div className="rounded-xl border border-black/[0.06] bg-white shadow-sm p-5 mb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600 mb-3">Education</p>
          <div className="flex items-baseline justify-between gap-4 flex-wrap mb-1">
            <p className="font-semibold text-[#1a1a18]">{EDUCATION.school}</p>
            <p className="text-xs text-[#a39e98]">{EDUCATION.location}</p>
          </div>
          <div className="flex items-baseline justify-between gap-4 flex-wrap mb-2">
            <p className="text-sm italic text-[#615d59]">{EDUCATION.degree}</p>
            <p className="text-xs text-[#a39e98]">{EDUCATION.date}</p>
          </div>
          <ul className="space-y-1.5">
            {EDUCATION.highlights.map((h, i) => (
              <li key={i} className="text-sm text-[#615d59] flex gap-2 leading-relaxed">
                <span className="text-red-600 mt-0.5 shrink-0">-</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Experience */}
        <div className="space-y-4 mb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600">Professional Experience</p>
          {EXPERIENCE.map((entry) => (
            <ResumeEntryCard key={entry.org} entry={entry} />
          ))}
        </div>

        {/* Leadership */}
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-red-600">Leadership & Extracurriculars</p>
          {LEADERSHIP.map((entry) => (
            <ResumeEntryCard key={entry.org + entry.role} entry={entry} />
          ))}
        </div>
      </div>

      <InsiderTip label="Why I showed you the annotations">
        <p>
          Most resume advice tells you what to write. I wanted you to see why each line exists. When you are
          rebuilding your own resume for deferred MBA apps, ask yourself for every single bullet: what is this
          line doing for my application? If you cannot answer that, cut it.
        </p>
      </InsiderTip>
    </SectionWrapper>
  );
}

function ResumeEntryCard({ entry }: { entry: ResumeEntry }) {
  return (
    <div className="rounded-xl border border-black/[0.06] bg-white shadow-sm overflow-hidden">
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-4 flex-wrap mb-0.5">
          <p className="font-semibold text-[#1a1a18]">
            {entry.org}
            {entry.orgDetail && <span className="font-normal text-[#a39e98] text-sm ml-2">({entry.orgDetail})</span>}
          </p>
          <p className="text-xs text-[#a39e98]">{entry.location}</p>
        </div>
        <div className="flex items-baseline justify-between gap-4 flex-wrap mb-2">
          <p className="text-sm italic text-[#615d59]">{entry.role}</p>
          <p className="text-xs text-[#a39e98]">{entry.dates}</p>
        </div>
        {entry.bullets.length > 0 && (
          <ul className="space-y-1.5">
            {entry.bullets.map((b, i) => (
              <li key={i} className="text-sm text-[#615d59] flex gap-2 leading-relaxed">
                <span className="text-red-600 mt-0.5 shrink-0">-</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {entry.annotation && (
        <div className="px-5 py-3 bg-red-50/50 border-t border-red-100">
          <p className="text-xs text-red-700 leading-relaxed">
            <span className="font-bold uppercase tracking-widest mr-1.5">Why this matters:</span>
            {entry.annotation}
          </p>
        </div>
      )}
    </div>
  );
}
