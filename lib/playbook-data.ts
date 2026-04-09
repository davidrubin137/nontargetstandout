// All playbook content as typed TypeScript data.
// Components are purely presentational. They receive data as props from here.

export type PlaybookSection = {
  id: string;
  label: string;
  number: string;
};

export type FirmTier = {
  tier: string;
  firms: string[];
  focus: string;
  highlight?: boolean; // MBB gets red border treatment
};

export type TimelineMonth = {
  label: string;
  short: string;
  strategy: boolean;
  nonStrategy: boolean;
  strategyNote?: string;
  nonStrategyNote?: string;
};

export type UnfairAdvantage = {
  number: string;
  title: string;
  body: string;
  keyTactic?: boolean;
};

export type Step = {
  number: number;
  title: string;
  description: string;
  subNote?: string;
};

export type StarBlock = {
  label: string;
  description: string;
  prompt: string;
};

export type Resource = {
  name: string;
  url?: string;
};

export type ResourceGroup = {
  label: string;
  items: Resource[];
};

// ─── Navigation ───────────────────────────────────────────────────────────────

export const SECTIONS: PlaybookSection[] = [
  { id: 'overview', label: 'Industry Overview', number: '01' },
  { id: 'timeline', label: 'Recruiting Timeline', number: '02' },
  { id: 'resume', label: 'Resume', number: '03' },
  { id: 'networking', label: 'Networking', number: '04' },
  { id: 'behavioral', label: 'Behavioral Interviews', number: '05' },
  { id: 'cases', label: 'Case Interviews', number: '06' },
  { id: 'advantages', label: 'The Non-Target Edge', number: '07' },
];

// ─── Industry Overview ────────────────────────────────────────────────────────

export const FIRM_TIERS: FirmTier[] = [
  {
    tier: 'MBB',
    firms: ['McKinsey', 'BCG', 'Bain'],
    focus: 'Strategy, C-suite decisions, most prestigious',
    highlight: true,
  },
  {
    tier: 'Tier 2 / Big 4 Strategy',
    firms: ['Oliver Wyman', 'Strategy&', 'EY-Parthenon', 'Kearney', 'L.E.K.'],
    focus: 'Strong strategy work, excellent exit opps',
  },
  {
    tier: 'Big 4 Consulting',
    firms: ['Deloitte', 'PwC', 'EY', 'KPMG'],
    focus: 'Transformation, operations, tech, typically implementation',
  },
  {
    tier: 'Ops & Turnaround',
    firms: ['Alvarez & Marsal', 'AlixPartners', 'FTI', 'BRG'],
    focus: 'Short-term bottom-line improvements',
  },
  {
    tier: 'Economic & Litigation',
    firms: ['Analysis Group', 'NERA', 'CRA', 'Cornerstone Research'],
    focus: 'Law firm and government advisory work',
  },
  {
    tier: 'Industry-Specific',
    firms: ['ZS', 'ClearView', 'Guidehouse', 'Stax', 'Bridgespan'],
    focus: 'Deep vertical expertise in a single sector',
  },
];

export const WHY_CONSULTING = [
  { label: 'Exposure', detail: 'Work across 6–10 industries and functions in your first two years' },
  { label: 'Learning', detail: 'Steeper learning curve than almost any other career path' },
  { label: 'Network', detail: 'C-suite access from day one: partners, CFOs, board members' },
  { label: 'Compensation', detail: '$80–140k year 1 + up to 20% bonus, plus world-class exit opps (PE, VC, MBA, corp strategy)' },
];

// ─── Recruiting Timeline ──────────────────────────────────────────────────────

export const TIMELINE_MONTHS: TimelineMonth[] = [
  {
    label: 'March',
    short: 'Mar',
    strategy: true,
    nonStrategy: true,
    strategyNote: 'Case prep, networking, developing behaviorals',
    nonStrategyNote: 'Case prep, networking, initial applications',
  },
  {
    label: 'April',
    short: 'Apr',
    strategy: true,
    nonStrategy: true,
    strategyNote: 'Case prep, networking, developing behaviorals',
    nonStrategyNote: 'Case prep, networking',
  },
  {
    label: 'May',
    short: 'May',
    strategy: true,
    nonStrategy: true,
    strategyNote: 'Case prep, networking, developing behaviorals',
    nonStrategyNote: 'Case prep, networking',
  },
  {
    label: 'June',
    short: 'Jun',
    strategy: true,
    nonStrategy: true,
    strategyNote: 'Case prep, networking, initial applications',
    nonStrategyNote: 'Case prep, networking',
  },
  {
    label: 'July',
    short: 'Jul',
    strategy: true,
    nonStrategy: true,
    strategyNote: 'Mock cases, polish behaviorals, apply heavily, start interviews',
    nonStrategyNote: 'Case prep, networking',
  },
  {
    label: 'August',
    short: 'Aug',
    strategy: true,
    nonStrategy: true,
    strategyNote: 'Polish casing, continue applying, interview heavily',
    nonStrategyNote: 'Mock cases, apply heavily, start interviews',
  },
  {
    label: 'September',
    short: 'Sep',
    strategy: true,
    nonStrategy: true,
    strategyNote: 'Finish interviews, secure offer',
    nonStrategyNote: 'Finish interviews, secure offer',
  },
  {
    label: 'October',
    short: 'Oct',
    strategy: false,
    nonStrategy: true,
    nonStrategyNote: 'Finish interviews, secure offer',
  },
];

// ─── Resume ───────────────────────────────────────────────────────────────────

export const RECRUITER_CRITERIA = [
  {
    label: 'Problem Solving & Impact',
    detail: 'Structured approach to hard problems. Quantified results. Show how you think.',
  },
  {
    label: 'Leadership',
    detail: 'Led teams toward a shared objective. Owned outcomes, not just tasks.',
  },
  {
    label: 'Teamwork',
    detail: 'Strong contributor on winning teams. Shows you can work in a client-facing environment.',
  },
];

export const RESUME_SECTIONS = [
  {
    label: 'Education',
    detail: 'GPA (3.7+ target), test scores if strong, awards with selectivity noted, quantitative coursework, case competition results',
  },
  {
    label: 'Professional Experience',
    detail: 'Any internship, business or non-business. Show impact, not just responsibilities.',
  },
  {
    label: 'Leadership & Extracurriculars',
    detail: '2–3 experiences with demonstrable, quantified impact. Consulting clubs, case comps, business orgs.',
  },
  {
    label: 'Skills & Interests',
    detail: 'Technical skills (data analysis, Excel, SQL, visualization) + personality. Make it human.',
  },
];

export const BULLET_EXAMPLES = [
  'Transformed individual customer profit margin analysis process using VBA functions and macros, improving efficiency by 60%.',
  'Developed an end-to-end operational map for the launch of a top PharmaCo\'s novel cancer therapy by synthesizing 30+ client research documents, resulting in the identification and resolution of 50+ knowledge gaps in the launch process.',
];

// ─── Networking ───────────────────────────────────────────────────────────────

export const TWO_TWO_TWO = [
  {
    number: '2',
    label: 'Small / Boutique Firms',
    detail: 'Start here to build confidence and sharpen your story before burning connections at MBB.',
  },
  {
    number: '2',
    label: 'Big 4 Consulting Firms',
    detail: 'Mid-tier volume. Good practice and real referral potential if you impress.',
  },
  {
    number: '2',
    label: 'Top Strategy Firms',
    detail: 'MBB, OW, Kearney. Save these until your pitch is airtight.',
  },
];

export const COLD_EMAIL_TEMPLATE = {
  subject: '[School] Student Interested in [Firm Name]',
  body: `I hope this email finds you well! My name is [Name], and I am a [year] at [University], majoring in [Major] with strong interests in strategy consulting.

I came across your profile on LinkedIn and noticed that [personalized detail: same school, similar background, whitepaper they wrote, industry they work in, etc.]. I'd love to connect to learn more about your experiences in consulting and [specific question based on their background]. Would you be available for a quick 15–30 minute call at [time/date]?

In case you'd like to learn more about me, I've attached my resume. Thank you for your time!`,
  hookNote: 'The personalized detail is everything. Generic emails get ignored. This line is where the work happens.',
};

export const CALL_STEPS: Step[] = [
  {
    number: 1,
    title: 'Background',
    description: 'Open with their story, not yours.',
    subNote: '"How was your time at [school]? What led you into consulting?"',
  },
  {
    number: 2,
    title: 'Experience',
    description: 'Learn about the actual job before you ask for anything.',
    subNote: '"What types of projects do you work on? What does a typical week look like? What pushes you to grow?"',
  },
  {
    number: 3,
    title: 'Advice',
    description: 'This is where non-targets get gold. Ask for the playbook.',
    subNote: '"What\'s made you successful here? What skills matter most? What would you tell yourself at 20?"',
  },
  {
    number: 4,
    title: 'Closing',
    description: 'Plant the seed for the referral, but don\'t ask directly yet.',
    subNote: '"Can I reach out in the future? Do you know what recruiting looks like? Is there anyone else you\'d connect me with?"',
  },
];

export const THANK_YOU_RULES = [
  'Send within 24 hours, no exceptions',
  'Reference 1–2 specific things you discussed (shows you were listening)',
  'Ask to stay in touch and follow up on any names they mentioned',
  'Keep it to 3–4 sentences max. No walls of text',
];

export const REFERRAL_LINE = `"I'm really excited about [role] at [firm]. I know it's very competitive. I plan to apply next month. Is there any way you can help get my application seen?"`;

// ─── Behavioral Interviews ────────────────────────────────────────────────────

export const TMAY_STEPS: Step[] = [
  {
    number: 1,
    title: 'Introduction',
    description: 'Name, school, year, major, and any honors or distinctions. 10 seconds.',
  },
  {
    number: 2,
    title: 'Optional Spark',
    description: 'One early moment that catalyzed your interest in consulting or business. Skip if it feels forced.',
  },
  {
    number: 3,
    title: 'Three Major Experiences',
    description: 'Walk through your 3 most compelling internships, projects, or involvements in chronological order.',
    subNote: 'For each: state your role, what you learned or the impact you created, what you liked AND what you wanted next, then use that to bridge to the next experience. The tie-forward is what separates good TMAYs from great ones.',
  },
  {
    number: 4,
    title: 'Close',
    description: 'End with: "And that\'s why I\'m here today." Tie your journey directly to this firm and this role.',
  },
  {
    number: 5,
    title: 'Time It',
    description: 'Target 90 seconds to 2 minutes. Practice out loud. Record yourself. Not scripts. Bullet points.',
  },
];

export const WHY_CONSULTING_STRUCTURE: Step[] = [
  {
    number: 1,
    title: 'State 2–3 Explicit Reasons',
    description: 'Exposure to multiple industries, accelerated skill development, working with exceptional people.',
  },
  {
    number: 2,
    title: 'Make Each Reason Personal',
    description: 'For each reason: why it matters to you specifically + why consulting is the only place to get it.',
  },
  {
    number: 3,
    title: 'Tie to Real Experiences',
    description: 'Ground each reason in something you actually did or learned. No generic aspirations.',
  },
];

export const WHY_FIRM_STRUCTURE: Step[] = [
  {
    number: 1,
    title: '2–3 Firm-Specific Reasons',
    description: 'Reference real conversations with people there, specific practice areas, or genuine differentiators. Never generic.',
  },
  {
    number: 2,
    title: 'Why It Matters + Why Here',
    description: 'For each reason: why it resonates with you + why it\'s unique to THIS firm, not any firm.',
  },
  {
    number: 3,
    title: 'Close by Restating',
    description: 'Summarize your reasons in one sentence. Shows clarity of thought, the thing consultants are hired for.',
  },
];

export const STAR_BLOCKS: StarBlock[] = [
  {
    label: 'Situation',
    description: 'Brief context. What was the environment?',
    prompt: 'Don\'t ramble. One or two sentences max.',
  },
  {
    label: 'Task',
    description: 'What you were responsible for. The end goal. Your role.',
    prompt: 'Make your individual ownership clear.',
  },
  {
    label: 'Action',
    description: 'The steps you took. Your specific contribution. Your thinking.',
    prompt: 'This is the bulk of the story. Show how you think.',
  },
  {
    label: 'Result',
    description: 'The outcome. Quantified impact. What you learned.',
    prompt: 'Numbers > adjectives. Always.',
  },
];

export const BEHAVIORAL_TIPS = [
  { tip: 'Bring energy', detail: 'The airport test is real. Sound like someone people want to spend 10 hours with on a plane. Genuine enthusiasm goes further than people think.' },
  { tip: 'Trust yourself', detail: 'Confident, not arrogant. Know your stories cold but don\'t sound scripted.' },
  { tip: 'Rehearse in bullet form', detail: 'Memorize the structure of your stories, not the words. Scripted answers kill authenticity.' },
  { tip: 'Research your interviewer', detail: 'Find them on LinkedIn beforehand. Tailor your small talk and examples to their background.' },
  { tip: 'Follow up within 24 hours', detail: 'A specific, personal thank you email referencing your conversation. Not a template.' },
];

// ─── Case Interviews ──────────────────────────────────────────────────────────

export const CASE_STEPS: Step[] = [
  {
    number: 1,
    title: 'Receive the Prompt',
    description: 'Listen carefully. Don\'t interrupt. Take notes.',
  },
  {
    number: 2,
    title: 'Playback',
    description: 'Restate the problem in your own words. Confirm the objective before you touch the framework.',
  },
  {
    number: 3,
    title: 'Clarify',
    description: 'Ask 1–2 targeted clarifying questions. Not a fishing expedition. Show you know what matters.',
  },
  {
    number: 4,
    title: 'Structure',
    description: 'Build a MECE framework. Think in buckets: Revenue vs. Cost, Internal vs. External, Short-term vs. Long-term.',
    subNote: 'MECE = Mutually Exclusive, Collectively Exhaustive. No overlap. Nothing missing.',
  },
  {
    number: 5,
    title: 'Analyze',
    description: 'Work through each branch. Ask for the data you need. Run the math out loud. Show your thinking.',
  },
  {
    number: 6,
    title: 'Brainstorm',
    description: 'When asked for ideas, be creative and structured, not random. Organize ideas into buckets.',
  },
  {
    number: 7,
    title: 'Charts & Data',
    description: 'State what you see, what it means, and what to do about it. Three beats, in order.',
  },
  {
    number: 8,
    title: 'Recommendation',
    description: 'Confident, structured, backed by your analysis. Lead with the answer, not the reasoning.',
    subNote: 'Never hedge your final recommendation. Consultants are paid to take a position.',
  },
];

export const CASE_TYPES = [
  'Market Sizing',
  'Profitability Analysis',
  'Market Entry',
  'M&A / Investment',
  'Operations Improvement',
  'Pricing Strategy',
];

// ─── Case Frameworks ─────────────────────────────────────────────────────────

export type FrameworkNode = {
  label: string;
  detail?: string;
  children?: FrameworkNode[];
};

export type CaseFramework = {
  caseType: string;
  title: string;
  when: string;
  approach: string;
  root: FrameworkNode;
  proTip: string;
};

export const CASE_FRAMEWORKS: CaseFramework[] = [
  {
    caseType: 'Profitability Analysis',
    title: 'Profitability Framework',
    when: 'Client profits are declining, margins are shrinking, or costs are out of control.',
    approach: 'Split the problem into Revenue and Costs. Drill into each until you find the broken piece. Always quantify the gap.',
    root: {
      label: 'Profitability',
      children: [
        {
          label: 'Revenue',
          children: [
            {
              label: 'Price',
              detail: 'Has pricing changed? Competitor pricing pressure? Discounting?',
            },
            {
              label: 'Volume',
              children: [
                { label: '# of Customers', detail: 'New customer acquisition declining? Churn increasing?' },
                { label: 'Units per Customer', detail: 'Are customers buying less per transaction?' },
              ],
            },
            {
              label: 'Product Mix',
              detail: 'Shift toward lower-margin products? Change in channel mix?',
            },
          ],
        },
        {
          label: 'Costs',
          children: [
            {
              label: 'Fixed Costs',
              detail: 'Rent, salaries, overhead, equipment. Have any of these spiked recently?',
            },
            {
              label: 'Variable Costs',
              detail: 'COGS, raw materials, shipping, commissions. Tied to volume.',
            },
            {
              label: 'Semi-Variable',
              detail: 'Labor that scales in steps, utilities, marketing spend.',
            },
          ],
        },
      ],
    },
    proTip: 'Don\'t just say "revenue is down." Quantify: "Revenue dropped 15%, driven by a 20% decline in volume partially offset by a 5% price increase." That level of precision is what separates you from every other candidate.',
  },
  {
    caseType: 'Market Entry',
    title: 'Market Entry Framework',
    when: 'Client wants to enter a new market, geography, or product category.',
    approach: 'Evaluate attractiveness of the market, the client\'s ability to win, and the best way to enter. In that order.',
    root: {
      label: 'Market Entry',
      children: [
        {
          label: 'Market Attractiveness',
          children: [
            { label: 'Market Size & Growth', detail: 'How big is the opportunity? Is it growing or flat?' },
            { label: 'Competitive Landscape', detail: 'Who are the incumbents? How concentrated is the market?' },
            { label: 'Customer Dynamics', detail: 'Who are the buyers? What do they value? Switching costs?' },
            { label: 'Barriers to Entry', detail: 'Regulations, capital requirements, IP, brand loyalty.' },
          ],
        },
        {
          label: 'Company Capabilities',
          children: [
            { label: 'Core Competencies', detail: 'What does the client do well that translates to this market?' },
            { label: 'Resources', detail: 'Capital, talent, technology, brand equity available.' },
            { label: 'Strategic Fit', detail: 'Does this align with the company\'s broader strategy?' },
          ],
        },
        {
          label: 'Entry Strategy',
          children: [
            { label: 'Organic Build', detail: 'Build from scratch. Slower but full control.' },
            { label: 'Acquisition', detail: 'Buy an existing player. Faster but expensive and risky.' },
            { label: 'Partnership / JV', detail: 'Share risk and leverage partner expertise.' },
          ],
        },
      ],
    },
    proTip: 'The biggest mistake candidates make: jumping straight to "how to enter" without first establishing "should we enter at all." Always start with market attractiveness.',
  },
  {
    caseType: 'M&A / Investment',
    title: 'M&A / Investment Framework',
    when: 'Client is considering acquiring a company, merging, or making an investment.',
    approach: 'Evaluate the target (is it a good asset?), the deal (is the price right?), and integration (can we actually make it work?).',
    root: {
      label: 'M&A / Investment',
      children: [
        {
          label: 'Target Evaluation',
          children: [
            { label: 'Market Position', detail: 'Market share, competitive advantages, brand strength.' },
            { label: 'Financials', detail: 'Revenue, margins, growth rate, cash flow, debt load.' },
            { label: 'Strategic Fit', detail: 'Does this fill a gap? New market, new capability, new customers?' },
          ],
        },
        {
          label: 'Deal Economics',
          children: [
            { label: 'Valuation', detail: 'DCF, comparable companies, precedent transactions. Is it fairly priced?' },
            { label: 'Synergies', detail: 'Revenue synergies (cross-sell, new channels) and cost synergies (eliminate redundancies).' },
            { label: 'Financing', detail: 'Cash, debt, stock? Impact on balance sheet and dilution.' },
          ],
        },
        {
          label: 'Integration & Risk',
          children: [
            { label: 'Cultural Fit', detail: 'Management alignment, employee retention risk, org structure.' },
            { label: 'Operational Integration', detail: 'Systems, processes, supply chain. Timeline and cost to integrate.' },
            { label: 'Risks', detail: 'Regulatory, customer attrition, key person dependency, hidden liabilities.' },
          ],
        },
      ],
    },
    proTip: 'PE firms love asking M&A cases. The candidates who win don\'t just evaluate the target. They stress-test the synergies with real numbers and flag the integration risks nobody else mentions.',
  },
  {
    caseType: 'Market Sizing',
    title: 'Market Sizing Framework',
    when: 'Estimate the size of a market, number of units sold, or revenue opportunity. Often a standalone question or embedded in a larger case.',
    approach: 'Pick a top-down or bottom-up approach. State your assumptions clearly. Round aggressively. The interviewer cares about your logic, not your final number.',
    root: {
      label: 'Market Sizing',
      children: [
        {
          label: 'Top-Down',
          detail: 'Start with a big number (population, GDP, total market) and narrow down.',
          children: [
            { label: 'Total Population / Base', detail: 'US population: ~330M. Pick the right starting point.' },
            { label: 'Segment', detail: 'Filter by age, geography, income, relevance. Get to your target group.' },
            { label: 'Adoption / Penetration', detail: 'What % of the target actually uses this product or service?' },
            { label: 'Frequency x Price', detail: 'How often do they buy? At what price? Multiply to get revenue.' },
          ],
        },
        {
          label: 'Bottom-Up',
          detail: 'Start with a single unit (one store, one customer) and scale up.',
          children: [
            { label: 'Unit Economics', detail: 'Revenue per customer, per transaction, or per location.' },
            { label: 'Scale Factor', detail: 'Number of locations, customers, or transactions to multiply by.' },
            { label: 'Adjustments', detail: 'Seasonality, regional variation, capacity constraints.' },
          ],
        },
      ],
    },
    proTip: 'Always sanity-check your answer at the end. "That gives me $2B for the US dog food market. The US pet industry is ~$130B total. Dog food being ~1.5% of that feels reasonable." That check shows business judgment, not just math.',
  },
  {
    caseType: 'Pricing Strategy',
    title: 'Pricing Strategy Framework',
    when: 'Client needs to price a new product, re-price an existing one, or respond to competitor pricing moves.',
    approach: 'Evaluate from three angles: what it costs you, what competitors charge, and what customers will pay. The right price sits at the intersection.',
    root: {
      label: 'Pricing Strategy',
      children: [
        {
          label: 'Cost-Based',
          detail: 'The floor. What does it cost to produce and deliver?',
          children: [
            { label: 'Unit Economics', detail: 'Variable cost per unit + allocated fixed costs.' },
            { label: 'Target Margin', detail: 'What margin does the business need to hit?' },
            { label: 'Break-Even Volume', detail: 'At this price, how many units do we need to sell to break even?' },
          ],
        },
        {
          label: 'Competitor-Based',
          detail: 'The benchmark. What are alternatives priced at?',
          children: [
            { label: 'Direct Competitors', detail: 'Comparable products in the same category.' },
            { label: 'Substitutes', detail: 'Alternative solutions the customer could use instead.' },
            { label: 'Positioning', detail: 'Premium, parity, or value? Where does the client want to sit?' },
          ],
        },
        {
          label: 'Value-Based',
          detail: 'The ceiling. What is the customer willing to pay?',
          children: [
            { label: 'Perceived Value', detail: 'What pain does this solve? What\'s the alternative cost?' },
            { label: 'Willingness to Pay', detail: 'Survey data, conjoint analysis, price elasticity.' },
            { label: 'Segmentation', detail: 'Different customers may value (and pay) differently.' },
          ],
        },
      ],
    },
    proTip: 'Most candidates default to cost-plus pricing. Strong candidates start with value-based pricing and work backwards. The question isn\'t "what does it cost?" It\'s "what is it worth to the customer?"',
  },
  {
    caseType: 'Operations Improvement',
    title: 'Operations Improvement Framework',
    when: 'Client has efficiency problems, bottlenecks, quality issues, or needs to cut costs without cutting output.',
    approach: 'Map the value chain end-to-end. Identify where time, money, or quality is being lost. Prioritize fixes by impact and feasibility.',
    root: {
      label: 'Operations Improvement',
      children: [
        {
          label: 'Process Analysis',
          children: [
            { label: 'Value Chain Mapping', detail: 'Map every step from input to output. Where are the bottlenecks?' },
            { label: 'Cycle Time', detail: 'How long does each step take? Where is time being wasted?' },
            { label: 'Capacity Utilization', detail: 'Are assets and people being used efficiently?' },
          ],
        },
        {
          label: 'Cost Levers',
          children: [
            { label: 'Procurement', detail: 'Can you renegotiate supplier contracts or consolidate vendors?' },
            { label: 'Labor', detail: 'Headcount optimization, automation, shift scheduling.' },
            { label: 'Overhead', detail: 'Facilities, admin, redundant processes that can be cut.' },
          ],
        },
        {
          label: 'Quality & Output',
          children: [
            { label: 'Defect Rate', detail: 'What % of output fails QC? What\'s the rework cost?' },
            { label: 'Customer Impact', detail: 'Is quality impacting customer satisfaction or retention?' },
            { label: 'Continuous Improvement', detail: 'Lean, Six Sigma, Kaizen. Systematic approach to ongoing gains.' },
          ],
        },
      ],
    },
    proTip: 'Operations cases reward specificity. Don\'t just say "improve efficiency." Say "reduce cycle time on Step 3 from 48 hours to 24 by automating the QC check, which saves $2M annually." That\'s consultant-level thinking.',
  },
];

export const PRACTICE_RESOURCES: ResourceGroup[] = [
  {
    label: 'Websites',
    items: [
      { name: 'PrepLounge', url: 'https://www.preplounge.com' },
      { name: 'Case Interview (Victor Cheng)', url: 'https://www.caseinterview.com' },
      { name: 'RocketBlocks', url: 'https://www.rocketblocks.me' },
      { name: 'MConsultingPrep', url: 'https://mconsultingprep.com' },
      { name: 'CaseCoach', url: 'https://www.casecoach.com' },
      { name: 'StrategyCase', url: 'https://strategycase.com' },
    ],
  },
  {
    label: 'Books',
    items: [
      { name: 'Case in Point by Cosentino', url: 'https://www.amazon.com/dp/0986370762' },
      { name: 'Case Interview Secrets by Victor Cheng', url: 'https://www.amazon.com/dp/0984183523' },
      { name: 'The Pyramid Principle by Barbara Minto', url: 'https://www.amazon.com/dp/0273710516' },
    ],
  },
  {
    label: 'Casebooks (PDFs)',
    items: [
      { name: 'Wharton Casebook 2017', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/9e9/726/218/Wharton_Case_Book_-_2017.pdf' },
      { name: 'Harvard Business School Casebook', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/a5a/292/f7a/Harvard_Business_School_Case_Book.pdf' },
      { name: 'Duke Fuqua Casebook 2018-2019', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/6fc/af2/e9c/Duke_Fuqua_Case_Book_2018-2019.pdf' },
      { name: 'Darden Casebook 2018-2019', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/54b/7fd/418/Darden_Case_Book_-_2018-2019.pdf' },
      { name: 'Kellogg Casebook 2012', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/069/649/518/Kellogg_Case_Book_-2012.pdf' },
      { name: 'Ross Casebook 2019', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/529/8d6/6fa/Ross_Case_Book_-_2019.pdf' },
      { name: 'NYU Stern Casebook 2015-2016', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/d31/eb6/e05/NYU_Stern_Case_Book_-_2015-2016.pdf' },
      { name: 'INSEAD Casebook 2011', url: 'https://files.cdn.thinkific.com/file_uploads/699121/attachments/2f8/c93/7cb/INSEAD_2011.pdf' },
      { name: 'Full case bank (CaseBasix)', url: 'https://www.casebasix.com/pages/mbb-case-bank' },
    ],
  },
];

// ─── Unfair Advantages ────────────────────────────────────────────────────────

export const UNFAIR_ADVANTAGES: UnfairAdvantage[] = [
  {
    number: '01',
    title: 'Partner Outreach via Whitepapers',
    body: "Find whitepapers, articles, or thought pieces published on the firm's website. Write a personalized email that references specific content and asks a pointed question about it. This gets Partner responses when generic cold emails get ignored. Everyone else is sending the same message. You're not.",
    keyTactic: true,
  },
  {
    number: '02',
    title: 'Non-Alumni Outreach',
    body: "Don't limit yourself to your school's alumni. Find people with similar backgrounds: also went to a state school, also came from a non-business major, also came up the hard way. They'll be more receptive and often become your loudest advocates.",
  },
  {
    number: '03',
    title: 'Volume + Personalization',
    body: 'Email 20–30 people a week. Every single email must have a personalized hook: a shared background, something they wrote, a specific question about their work. Track every contact, every conversation, every follow-up in a spreadsheet. Volume without personalization is spam. Personalization without volume is too slow.',
  },
  {
    number: '04',
    title: '90-Day Case Prep',
    body: 'Start 3 months before interviews. Case every single day, 2–3 hours. Get a partner. Do live cases. Practice out loud, not just reading frameworks. This is the single biggest differentiator for non-target students. Most people start the week before. That\'s why they fail.',
    keyTactic: true,
  },
  {
    number: '05',
    title: 'Genuine Enthusiasm Wins',
    body: "People refer and hire the student who wants it more than anyone else. Not fake enthusiasm, real enthusiasm. Show that you've done your homework on the firm, that you care about the specific practice, that you want this more than your safety school counterpart who has the brand name. It goes further than you think.",
  },
  {
    number: '06',
    title: 'Build a Coherent Story Arc',
    body: "Non-target students need a narrative. Get involved in consulting clubs, case competitions, and business orgs early. Build a story that shows intellectual curiosity, leadership, and momentum. Grades matter too: aim for 3.7+ and pick a quantitative major. These are table stakes. Start building the story freshman year.",
  },
];
