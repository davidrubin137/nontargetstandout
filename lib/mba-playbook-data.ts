// MBA Standout playbook content as typed TypeScript data.
// Mirrors the structure of lib/playbook-data.ts.
// Components are purely presentational and consume from here.
//
// Scope: DEFERRED MBA programs only. Audience: undergrads applying during senior year.
// Voice: first-person, from David's own cycle (4 M7 admits from a non-target).

export type MBAPlaybookSection = {
  id: string;
  label: string;
  number: string;
};

export type MBASchool = {
  name: string;
  shortName: string;
  cluster: 'M7' | 'Top';
  deferredProgram: string;
  whatTheyReward: string;
  signal: string;
  myResult: 'admit' | 'rejected-no-interview' | 'rejected-post-interview' | 'did-not-apply';
  myNote?: string;
};

export type EssayType = {
  id: string;
  label: string;
  promptExample: string;
  hiddenAsk: string;
  howIApproachedIt: string;
  structureMoves: string[];
  mistakesIMade: string[];
};

export type VoiceObservation = {
  observation: string;
  myBefore: string;
  myAfter: string;
  whyIChangedIt: string;
};

export type RevisionLesson = {
  essay: string;
  beforeText: string;
  afterText: string;
  whatIChanged: string;
  whyItMattered: string;
};

export type Principle = {
  number: string;
  title: string;
  body: string;
};

export type TimelinePhase = {
  phase: string;
  months: string;
  actions: string[];
};

// ─── Navigation ───────────────────────────────────────────────────────────────

export const MBA_SECTIONS: MBAPlaybookSection[] = [
  { id: 'landscape', label: 'The Deferred MBA Landscape', number: '01' },
  { id: 'timeline', label: 'Application Timeline', number: '02' },
  { id: 'resume', label: 'The Deferred MBA Resume', number: '03' },
  { id: 'discovery', label: 'Story Discovery', number: '04' },
  { id: 'essays', label: 'The Four Essays', number: '05' },
  { id: 'voice', label: 'The Admissions Voice', number: '06' },
  { id: 'edge', label: 'The Underdog Edge', number: '07' },
];

// ─── Section 01: The Deferred MBA Landscape ──────────────────────────────────
// Every school below has an undergrad-facing deferred enrollment program.
// My results are honest — 4 admits, 2 rejections, 1 not applied.

export const MBA_SCHOOLS: MBASchool[] = [
  {
    name: 'Harvard Business School',
    shortName: 'HBS',
    cluster: 'M7',
    deferredProgram: '2+2 Program',
    whatTheyReward: 'Leadership outcomes at scale. Evidence you have already changed an organization, not just performed inside one.',
    signal: 'HBS wants operators who lead. If your resume reads "analyst who executed well," the essays have to do heavy lifting to reframe you as a leader.',
    myResult: 'rejected-no-interview',
    myNote: 'Rejected without interview. In hindsight my application was too analytical and not visibly about leading people. I would lead harder with a single leadership story next time.',
  },
  {
    name: 'Stanford GSB',
    shortName: 'GSB',
    cluster: 'M7',
    deferredProgram: 'Deferred Enrollment',
    whatTheyReward: 'Authentic self-knowledge and intellectual vitality. The "what matters most to you and why" essay is the whole game.',
    signal: 'GSB has the lowest acceptance rate of any MBA. Voice and depth of reflection matter more than resume strength.',
    myResult: 'rejected-post-interview',
    myNote: 'Interviewed and rejected. My "what matters most" essay was not personal enough — I defaulted to professional framing on a prompt that demands a deeper answer.',
  },
  {
    name: 'Wharton',
    shortName: 'Wharton',
    cluster: 'M7',
    deferredProgram: 'Moelis Advance Access Program',
    whatTheyReward: 'Analytical horsepower plus a concrete gift you bring to the community. Wharton is a builder school — they want people who will contribute, not just enroll.',
    signal: 'Strong fit for quant, finance, and consulting backgrounds. The contribution essay carries real weight.',
    myResult: 'admit',
    myNote: 'Admitted. My contribution essay proposed a specific ethical-innovation club drawn from my bioethics background. A specific institutional gift beat generic enthusiasm.',
  },
  {
    name: 'Chicago Booth',
    shortName: 'Booth',
    cluster: 'M7',
    deferredProgram: 'Booth Scholars',
    whatTheyReward: 'Analytical curiosity and a personal answer to "who are you outside the classroom." The Booth personal essay rewards real self-awareness over polish.',
    signal: 'If your personal essay reads like a highlight reel, Booth will see through it. They weight the personal essay more than most schools.',
    myResult: 'admit',
    myNote: 'Admitted. My first personal essay was about winning a wrestling match. I scrapped it and rebuilt around a mentorship moment that forced me to see a blind spot.',
  },
  {
    name: 'Columbia Business School',
    shortName: 'CBS',
    cluster: 'M7',
    deferredProgram: 'Deferred Enrollment',
    whatTheyReward: 'New York positioning, immediacy, and a sharp case for why Columbia specifically — not just any MBA — fits your trajectory.',
    signal: 'Generic "why MBA" answers die at Columbia. They want you to explain why the MBA needs to happen and why it needs to happen here.',
    myResult: 'admit',
  },
  {
    name: 'MIT Sloan',
    shortName: 'Sloan',
    cluster: 'M7',
    deferredProgram: 'MIT Sloan Early Admission',
    whatTheyReward: 'Action orientation. The cover letter format rewards concrete stories about what you actually did, not what you believe.',
    signal: 'Write like an operator describing moves you already made. STEM and quant backgrounds are welcome here.',
    myResult: 'admit',
    myNote: 'Admitted. The Sloan cover letter format helped me — it forced me to tell short, specific action stories rather than abstract reflection.',
  },
  {
    name: 'Kellogg',
    shortName: 'Kellogg',
    cluster: 'M7',
    deferredProgram: 'Future Leaders',
    whatTheyReward: 'Collaborative leadership. Stories of impact achieved through other people, not solo heroics.',
    signal: 'Kellogg is the most explicit about wanting team players. If your best stories are all "I did X alone," you will struggle here.',
    myResult: 'did-not-apply',
  },
  {
    name: 'Yale SOM',
    shortName: 'Yale SOM',
    cluster: 'Top',
    deferredProgram: 'Silver Scholars Program',
    whatTheyReward: 'Mission-driven applicants. Yale SOM is explicit about wanting leaders who care about "business and society" — nonprofit, policy, and social impact stories play well.',
    signal: 'If your story is "I want to make money at a PE fund," Yale SOM is not your best fit.',
    myResult: 'did-not-apply',
  },
  {
    name: 'Darden',
    shortName: 'Darden',
    cluster: 'Top',
    deferredProgram: 'Future Year Scholars',
    whatTheyReward: 'Case-method compatibility — participatory, intellectually generous, eager to learn through discussion.',
    signal: 'Darden wants applicants who will engage in every class. Introvert-coded essays are a harder sell here.',
    myResult: 'did-not-apply',
  },
  {
    name: 'Ross',
    shortName: 'Ross',
    cluster: 'Top',
    deferredProgram: 'Future MBA Program',
    whatTheyReward: 'Action-based learning fit. Ross is known for its MAP program — applicants who want to learn by doing real consulting projects do well.',
    signal: 'Emphasize hands-on experience and appetite for real-client work.',
    myResult: 'did-not-apply',
  },
  {
    name: 'Haas',
    shortName: 'Haas',
    cluster: 'Top',
    deferredProgram: 'Accelerated Access Program',
    whatTheyReward: 'The four defining principles: question the status quo, confidence without attitude, students always, beyond yourself. The essays quietly map to these.',
    signal: 'Read the four principles before writing a word. The Haas essays reward applicants who have clearly internalized them.',
    myResult: 'did-not-apply',
  },
];

// Deferred MBA is the only pathway this playbook covers.
// These profiles describe the archetypes INSIDE that pathway.
export const APPLICANT_PROFILES = [
  {
    label: 'The Early-Decider',
    detail: 'Knew by sophomore year they wanted the MBA and targeted deferred programs from the start. Usually targeting 2+2 or Advance Access. Clearest career thesis, highest bar on specificity.',
  },
  {
    label: 'The Late-Pivot',
    detail: 'Applied senior year after realizing a deferred admit lets them take risks early in their career with the MBA locked in. This was me. The story has to explain why the MBA now, not later.',
  },
  {
    label: 'The Non-Target Striver',
    detail: 'State school or non-Ivy undergrad. Academic credentials are strong but the resume does not have the usual polish signals. The essays have to carry more weight.',
  },
];

export const LANDSCAPE_TRUTHS = [
  {
    label: 'Deferred is not the easier door',
    detail: 'The admit rate on some deferred programs looks higher because the pool self-selects for strong credentials. The bar on the essays is the same or higher — maybe more, because you have less work experience to lean on.',
  },
  {
    label: 'School fit is real',
    detail: 'I sent broadly similar material to six schools and got four admits and two rejections. The schools that said yes were the ones where my story actually mapped to what they reward. Fit is not a cliche.',
  },
  {
    label: 'Rejections are data',
    detail: 'My two rejections (HBS no-interview, GSB post-interview) told me exactly which signals I was missing at those specific schools. Treat a rejection like a debug log, not a grade.',
  },
  {
    label: 'The essays are the whole game',
    detail: 'Your GPA, GMAT, and resume get you into consideration. The essays decide what happens next. That flips the usual student mindset where grades are everything.',
  },
];

// ─── Section 02: Application Timeline ─────────────────────────────────────────
// Anchored to undergrad senior year (or rising senior summer for early deadlines).

export const APPLICATION_TIMELINE: TimelinePhase[] = [
  {
    phase: 'Foundation',
    months: 'Spring of junior year → summer',
    actions: [
      'Take the GMAT or GRE early in the spring — you want this done before essay season',
      'Write down every meaningful experience, decision, and turning point from the last four years',
      'Read the essay prompts for every deferred program you are considering. Do not start drafting — just read until you can state what each prompt is really asking',
      'Pick 4–6 target programs deliberately — do not apply to all 11 just because you can',
    ],
  },
  {
    phase: 'Story Discovery',
    months: 'Early summer',
    actions: [
      'For each prompt, brainstorm 3–5 possible story directions before writing a word',
      'Pressure-test each direction against: what does this reveal? how does it differ from my resume? does it match what this specific school rewards?',
      'Pick one direction per prompt and commit — blending ideas produces mush',
      'Write the personal essay first. It anchors the others.',
    ],
  },
  {
    phase: 'Drafting',
    months: 'Late summer → early fall',
    actions: [
      'First drafts at 50% of the word count so you focus on craft, not cutting',
      'Build a shared outline across all essays for a single school so they do not contradict each other',
      'Sit with drafts for 24–48 hours before editing — fresh eyes catch what tired ones miss',
      'Get outside reads from one or two trusted people, not a committee',
    ],
  },
  {
    phase: 'Submission',
    months: 'Deadlines hit between late August and mid-April depending on program',
    actions: [
      'Know every deadline. Deferred deadlines are NOT aligned across schools — some close in August, some in April',
      'Submit early where possible. Round 1 equivalents have better odds at most schools',
      'Prep interviews using your own essays as the source of truth — inconsistency is the fastest way to lose an admit',
      'Send a thoughtful, specific thank-you within 24 hours of every interview',
    ],
  },
];

// ─── Section 04: Story Discovery ─────────────────────────────────────────────
// The questions I actually asked myself before I wrote a word of any essay.

export const BRAINSTORM_QUESTIONS = [
  'What does this story reveal about me that the rest of my application does not already show?',
  'How is this different from what the next Rutgers econ major sends in?',
  'Is there movement in this story, or am I just describing a static version of myself?',
  'Is there a moment here where I was wrong about something and had to correct it?',
  'Does this story match what THIS specific school rewards, or am I forcing it?',
];

// ─── Section 05: The Four Essays ─────────────────────────────────────────────

export const ESSAY_TYPES: EssayType[] = [
  {
    id: 'personal',
    label: 'The Personal Essay',
    promptExample: '"Tell us about who you are outside of work and the classroom." (Booth, 250+ words)',
    hiddenAsk: 'Do you actually know yourself? Would the rest of the class learn anything from spending two years next to you?',
    howIApproachedIt: 'My first draft was about winning a wrestling match. I thought it showed grit. It actually showed nothing except that I could win. I scrapped it entirely and rebuilt around a moment with another person — a kid who cold-emailed me for mentorship — where I realized my "helping" had always been about me. That is the version that got in.',
    structureMoves: [
      'Open in a specific scene — a moment, a conversation, a sentence someone said to you',
      'One story, one moment. Resist the urge to tour your personality',
      'Show the version of you at the start of the story, then the version at the end. Those have to be different people',
      'End on the new self-knowledge, not a moral or a thesis',
    ],
    mistakesIMade: [
      'Led with an action scene that had no other person in it — turned an EQ prompt into a solo highlight reel',
      'Confused "challenging" with "growing" — you can overcome something without actually changing',
      'Told the reader how I felt instead of showing the moment that made me feel it',
    ],
  },
  {
    id: 'goals',
    label: 'The Goals Essay',
    promptExample: '"How will the MBA help you achieve your professional goals?" (Wharton, ~500 words)',
    hiddenAsk: 'Do you actually know where you are going? Is the MBA genuinely necessary to get there, or just a nice-to-have credential?',
    howIApproachedIt: 'My first goals essay named "American Express or Venmo" as target companies. That was me signaling I cared about fintech without doing the work. I rewrote it with Cedar and Pearl Health — specific healthcare-fintech startups at the exact intersection I claimed to care about. The specificity did more for me than any adjective could have.',
    structureMoves: [
      'One sentence per career step: where I am now → pre-MBA → MBA → immediate post-MBA → long-term. Keep it tight',
      'Name real companies, real roles, real professors. Generic categories signal you did not do the research',
      'Use confident verbs. "I aim to found" beats "I hope to found" — the former sounds like a plan, the latter like a daydream',
      'Make the MBA sound non-optional. "The MBA would help" is a red flag. "I need the MBA because X" is the bar',
    ],
    mistakesIMade: [
      'Named companies that were too big and too generic (American Express) when the specific play was smaller, newer startups',
      'Leaned on hedging language ("I would like to," "I hope to") that made me sound uncertain about my own plan',
      'Listed Wharton features I liked instead of tying each to a specific career step',
    ],
  },
  {
    id: 'contribution',
    label: 'The Contribution Essay',
    promptExample: '"How will you contribute to our community?" (Wharton, ~400 words)',
    hiddenAsk: 'What unique thing can only you bring to this school? What would they lose by admitting someone else instead of you?',
    howIApproachedIt: 'I brainstormed four ideas before writing. The winner was a Wharton Ethical Innovation Club drawn from my bioethics-club background — a real extracurricular I actually ran, tied to a real need on campus. The lesson: the contribution has to be something you are already uniquely positioned to do, not something you are inventing to sound different.',
    structureMoves: [
      'Open in a moment that proves the contribution — ideally a scene from something you already do',
      'Propose one specific thing: a club, a panel, an initiative, a curriculum addition. Vague energy is death',
      'Tie the proposal to a dimension of you that no one else in the admit class will have',
      'Explain why THIS school specifically needs what you are offering',
    ],
    mistakesIMade: [
      'Considered a "bring diversity and energy" angle in an early draft — every applicant says that, it reveals nothing',
      'Almost listed existing clubs I would join instead of proposing something new I would build',
      'Early draft buried the quote that opened my final version inside a paragraph instead of isolating it',
    ],
  },
  {
    id: 'why-school',
    label: 'Why This School',
    promptExample: '"Why our program specifically?" (often combined with the goals essay)',
    hiddenAsk: 'Did you do real research on this school, or are you applying everywhere with the same template?',
    howIApproachedIt: 'The test I set for myself: could I name, for every school, a specific professor, a specific course, a specific club or trek, and explain how each one plugged into my actual post-MBA plan? If I could not, I was not ready to write the essay yet.',
    structureMoves: [
      'Every school resource you name gets tied to a specific skill you need or career step you are making',
      'Use "Professor Name\'s Course Title" — knowing whose class it is signals you looked',
      'Name at least one student club or trek. These are the signals that separate real research from marketing-page skimming',
      'If you can reference a conversation with a current student, do it — it is the highest-credibility signal available',
    ],
    mistakesIMade: [
      'Wrote about "the diverse and global community" in early drafts — that phrase applies to literally every MBA program',
      'Listed things I liked without explaining why those specific things mattered to my plan',
      'Recycled a paragraph across two schools without retailoring — caught it before submitting, barely',
    ],
  },
];

// ─── Section 06: The Admissions Voice ────────────────────────────────────────
// These are things I noticed while revising MY OWN drafts. They are not rules
// from anyone's style guide — they are patterns that kept showing up across
// what got cut between my first and final versions.

export const VOICE_OBSERVATIONS: VoiceObservation[] = [
  {
    observation: 'Contractions make you sound like you are talking, not writing',
    myBefore: "I've realized that the greatest constraint on healthcare innovation isn't clinical.",
    myAfter: 'I have realized that the greatest constraint on healthcare innovation is not clinical.',
    whyIChangedIt: 'Contractions read casual. Admissions essays are closer to a cover letter than a blog post — the register needs to match. Every contraction I cut made the sentence land harder.',
  },
  {
    observation: 'Past continuous tense hides what you actually did',
    myBefore: 'I had been designing sales strategies for a MedTech company.',
    myAfter: 'I designed sales strategies for a MedTech company.',
    whyIChangedIt: 'The past continuous version sounds like I was drifting through the experience. The simple past puts me in the driver seat of my own story.',
  },
  {
    observation: 'Hedging verbs signal you are asking permission',
    myBefore: 'I hope to found a healthcare fintech company.',
    myAfter: 'I aim to found a healthcare fintech company.',
    whyIChangedIt: '"Hope to" is what you say when you are not sure you are allowed to have the goal. "Aim to" is what you say when you already own it. Adcoms can hear the difference.',
  },
  {
    observation: 'Named people beat named things',
    myBefore: 'Fintech with Shimon Kogan.',
    myAfter: "Shimon Kogan's Fintech.",
    whyIChangedIt: 'Leading with the professor tells the reader I know whose class it is. Leading with the course title tells them I found it on a website. Same information, opposite signals.',
  },
  {
    observation: '"My" is almost always cuttable',
    myBefore: 'My club members and I rarely reached consensus.',
    myAfter: 'Club members and I rarely reached consensus.',
    whyIChangedIt: 'If the possessive is obvious from context, it is noise. Every extra word in an essay at the word-count ceiling steals oxygen from a better word.',
  },
  {
    observation: 'Numbers under ten read better spelled out',
    myBefore: 'I worked at Oliver Wyman for 2 years.',
    myAfter: 'I worked at Oliver Wyman for two years.',
    whyIChangedIt: 'Numerals look like a memo. Spelled-out numbers read like prose. Small thing, but the whole essay feels more crafted when you are consistent about it.',
  },
  {
    observation: 'Precision beats range',
    myBefore: 'Oliver was one-and-a-half to two years younger than me.',
    myAfter: 'Oliver was up to two years younger than me.',
    whyIChangedIt: 'Ranges are noise masquerading as accuracy. Pick the tighter framing. Readers trust writing that commits to a number.',
  },
  {
    observation: 'Strong quotes belong on their own line',
    myBefore: 'This was a frequent question that I might ask in meetings, "Just because we could, should we?"',
    myAfter: '"Just because we could, should we?"\n\nI frequently asked this question in meetings.',
    whyIChangedIt: 'Quotes buried inside a paragraph get skimmed. Quotes isolated on their own line get read. I learned this the hard way when the isolated version started getting reactions from readers that the buried version never did.',
  },
  {
    observation: 'Capitalized job titles mid-sentence read like a LinkedIn headline',
    myBefore: 'I pursued the Product Management Role at Cedar because...',
    myAfter: 'I pursued the product management role at Cedar because...',
    whyIChangedIt: 'Unnecessary capitalization is a corporate tic. Lowercase reads like actual writing.',
  },
  {
    observation: 'Course names in quotes look like you are being tentative',
    myBefore: 'I want to take "Decoding Fintech" with Shimon Kogan.',
    myAfter: "I want to take Shimon Kogan's Decoding Fintech.",
    whyIChangedIt: 'The quotes make the course title feel like a thing you heard about secondhand. No quotes, professor-first, full confidence.',
  },
];

// ─── Real revision examples from my own essays — Section 05 ──────────────────

export const REVISION_LESSONS: RevisionLesson[] = [
  {
    essay: 'Booth Personal Essay',
    beforeText:
      'I was being suffocated in a near chokehold. On this night, I was wrestling up a weight class. The referee had blown the whistle to start the match and, somehow, I found myself slammed prone to the mat just thirty seconds into the six-minute event…',
    afterText:
      'In September, I received a cold email from Oliver, a junior at Ramapo College of New Jersey, who asked if I could meet with him to discuss how I operated the Rutgers Consulting Group…',
    whatIChanged:
      'I scrapped the wrestling story entirely and started over with a moment between me and another person.',
    whyItMattered:
      'The prompt asked who I am outside the classroom. My first draft was technically an extracurricular story, but it was all me, alone, winning. No other person in the scene. No growth. The Oliver story did the thing the prompt actually wanted — it put me in a moment where I had to see myself through someone else\'s eyes. That is the move that unlocked the essay.',
  },
  {
    essay: 'Booth Why Booth',
    beforeText:
      'Whether it was designing sales strategies for a MedTech company or advising pharmaceutical clients on drug launch strategy while interning at a life sciences consulting firm, I have been amazed by the impact that life-saving medical innovations could have…',
    afterText:
      'In each experience I have had in the healthcare industry, every solution I designed to promote the commercial success of lifesaving medical innovations was constrained by high costs and inefficient payments in the U.S. healthcare system.',
    whatIChanged:
      'I stopped listing what I did and started telling the reader what I understood from doing it.',
    whyItMattered:
      'The first draft was a resume recap. Adcoms already have my resume — they do not need me to read it back to them. Rewriting the opener as a synthesized pattern ("every solution I designed was constrained by X") showed I had actually thought about my own experiences, not just collected them.',
  },
  {
    essay: 'Wharton Contribution',
    beforeText:
      'This was a frequent question that I might ask in a Rutgers Bioethics Society meeting as a moderator for the club\'s discussions…',
    afterText:
      '"Just because we could have this lifesaving innovation, should we?"\n\nI frequently asked this question in Rutgers Bioethics Society meetings as a moderator for our discussions…',
    whatIChanged:
      'I pulled the quote out of the sentence and put it on its own line. I also rewrote "this was a question I might ask" as "I frequently asked."',
    whyItMattered:
      'Two moves, same goal: make the essay feel like it was written by someone who owned the story. The isolated quote forces the reader to stop and absorb it. The active voice ("I asked" vs "this was a question I might ask") removes the weird distance between me and my own extracurricular. Small edits, big difference in how the essay reads.',
  },
];

// ─── The principles I took away from my own cycle ────────────────────────────
// Seven lessons I wrote down after the dust settled. Not a framework from
// anywhere else — just what actually mattered in my own process.

export const PRINCIPLES: Principle[] = [
  {
    number: '01',
    title: 'The essays are the whole game',
    body: 'Once your GPA and test score clear the bar, everything else is the essays. Treat them like the main event, not a box to check. I spent more hours on four essays than I did studying for the GMAT, and that was the right ratio.',
  },
  {
    number: '02',
    title: 'Figure out what the prompt is really asking',
    body: 'Every prompt has a surface question and a hidden question. "Who are you outside the classroom" is not asking for a hobby — it is asking if you have EQ. Until you can state the hidden question in one sentence, you are not ready to write.',
  },
  {
    number: '03',
    title: 'One moment, not a tour',
    body: 'The temptation when you are non-target is to cram every interesting thing you have ever done into the essay to prove you belong. It backfires. The best essays pick one moment and go deep. Trust that depth beats breadth.',
  },
  {
    number: '04',
    title: 'Show a version of yourself you had to correct',
    body: 'The single most powerful move in a personal essay is revealing something you got wrong and then fixed. "I realized my mentoring had always been about me" is more memorable than any achievement. Self-correction is the thing most applicants will not do — which is exactly why it works.',
  },
  {
    number: '05',
    title: 'Scene before statement',
    body: 'Never open with a thesis. Open in a scene, a conversation, a specific moment. Let the meaning emerge from the story instead of announcing it up front. Readers believe what they feel before what they are told.',
  },
  {
    number: '06',
    title: 'Specificity is the proof of research',
    body: 'Anyone can say "I love Wharton." Only someone who actually did the work can say "Adam Grant\'s Foundations of Teamwork will let me stress-test my leadership assumptions before applying them on a founding team." Names of professors, companies, clubs, and events are the only real signal that you looked.',
  },
  {
    number: '07',
    title: 'Every essay does a different job',
    body: 'Personal = who you are. Goals = where you are going. Contribution = what unique thing you bring. Why-school = why this place specifically. They must not overlap, must not contradict, and together they have to add up to one coherent person. I outlined all of them for a given school side-by-side before drafting any of them.',
  },
];

// ─── Section 07: The Underdog Edge ───────────────────────────────────────────
// Written from a non-target seat. These are moves I made that I think were
// disproportionately important given my starting point.

export const UNDERDOG_TACTICS: { number: string; title: string; body: string }[] = [
  {
    number: '01',
    title: 'Disrupt the story the adcom is already writing',
    body: 'An adcom spends 90 seconds on your resume and forms a story: "Rutgers, econ, consulting, another one." Your essays have to interrupt that story. Lead with the dimension they would not expect. For me it was bioethics — a random extracurricular that ended up being my most distinctive thread because it was the least "consulting bro" thing on my resume.',
  },
  {
    number: '02',
    title: 'Use your rejections as a diagnostic',
    body: 'I was rejected at HBS without interview and at Stanford post-interview. Both told me something specific. HBS wanted bigger, visible leadership outcomes — I had written about analytical work. Stanford wanted deeper personal reflection — I had defaulted to professional framing. The four admits came from leaning into what those rejections revealed. A rejection is not a grade, it is a debug log.',
  },
  {
    number: '03',
    title: 'You cannot out-credential an Ivy kid. You can out-specific them.',
    body: 'A Harvard undergrad has credentials you cannot match. But specificity is free. I beat better-credentialed applicants to admits by knowing more about the specific schools I was applying to than they bothered to learn. Named courses. Named professors. Named companies. That stuff is not glamorous but it works.',
  },
  {
    number: '04',
    title: 'Pick one defining moment and trust it',
    body: 'The non-target reflex is to prove you belong by cramming in every impressive thing you have ever done. Wrong move. Pick one moment that reveals the most about who you actually are, and trust that depth beats breadth. Adcoms remember stories, not lists of accomplishments.',
  },
  {
    number: '05',
    title: 'Think about how you appear BEFORE you write',
    body: 'Before drafting anything, I wrote down what a stranger would assume about me from my resume alone. Then I asked which of those assumptions I needed to confirm, disrupt, or deepen. Every essay got written against that map. Most applicants skip this step and end up writing essays that duplicate what their resume already says.',
  },
  {
    number: '06',
    title: 'The essays are your only shot at controlling the narrative',
    body: 'Your GPA is fixed. Your GMAT is fixed. Your resume is mostly fixed. The essays are the one place you get to tell the adcom what your story is instead of letting them guess. Treat them like the highest-leverage hours in your entire application — because they are.',
  },
];
