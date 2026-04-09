export type FirmProfile = {
  slug: string;
  name: string;
  tier: string;
  tagline: string;
  about: {
    overview: string;
    size?: string;
    headquartered?: string;
    notableFor?: string[];
  };
  culture: {
    summary: string;
    traits: string[];
  };
  pridedOn: {
    summary: string;
    points: string[];
  };
  interview: {
    summary: string;
    format: string[];
    caseStyle?: string;
    tips: string[];
  };
};

export const FIRM_PROFILES: FirmProfile[] = [
  // ─── MBB ──────────────────────────────────────────────────────────────────
  {
    slug: 'mckinsey',
    name: 'McKinsey & Company',
    tier: 'MBB',
    tagline: 'The most prestigious name in consulting. A relentlessly intellectual firm.',
    about: {
      overview:
        "McKinsey is the world's most recognized management consulting firm, advising the C-suite and boards of the largest organizations on their most critical decisions. They work across every major industry and function, from strategy and M&A to organizational design and operations.",
      size: '~45,000 consultants globally',
      headquartered: 'New York, NY',
      notableFor: [
        'McKinsey alumni network ("the Firm alumni") are in virtually every CEO seat globally',
        'McKinsey Global Institute publishes widely-read economic research',
        'Pioneered the use of MBAs in consulting',
      ],
    },
    culture: {
      summary:
        'Intensely intellectual, rigorous, and hierarchical. Up-or-out is strictly enforced. The culture rewards analytical precision and structured communication above all else.',
      traits: [
        'Problem-led thinking: they have "the McKinsey way" of structuring problems',
        'Significant travel expectations. Client site 4 days/week is common',
        'High internal standards; feedback culture is direct and frequent',
        'Prestige-conscious. McKinsey people know they work at McKinsey',
        'Strong internal development (learning & development is a real investment)',
      ],
    },
    pridedOn: {
      summary:
        'The network, the brand, and the intellectual standard. McKinsey believes it attracts the best talent in the world and operates accordingly.',
      points: [
        'The alumni network: CEOs, politicians, investors who all came through the firm',
        'Global scale across 65+ countries with true international mobility',
        'Thought leadership: McKinsey Quarterly, McKinsey Global Institute',
        'Their "One Firm" culture: globally consistent standards',
      ],
    },
    interview: {
      summary:
        'McKinsey uses a problem-led case interview format, not framework-first. They expect you to define the problem before reaching for a structure. Add in the McKinsey Problem Solving Game (digital assessment) and rigorous behavioral rounds.',
      format: [
        'Problem Solving Game (Imbellus/Solve): digital cognitive assessment',
        'First Round: 2 interviews, each 45–60 min (1 case + behavioral per interview)',
        'Final Round: 3 interviews, 2 cases each, typically with Partners',
        'PEI (Personal Experience Interview): deep behavioral storytelling',
      ],
      caseStyle:
        'Problem-led, not candidate-led. McKinsey interviewers drive the case and ask directed questions. They want to see how you think under pressure, not whether you can recite the MECE framework. Math is tested heavily.',
      tips: [
        'Don\'t open with a pre-built framework. Ask a clarifying question, then structure',
        'The PEI is as important as the case. Have 3 polished leadership stories ready',
        'Practice "synthesis". McKinsey loves asking for your hypothesis mid-case',
        'The Solve game cannot be prepped. Just stay calm and think clearly',
      ],
    },
  },
  {
    slug: 'bcg',
    name: 'Boston Consulting Group',
    tier: 'MBB',
    tagline: 'The innovation and ideas firm. Known for creativity alongside analytical rigor.',
    about: {
      overview:
        "BCG is consistently ranked #1 or #2 globally in consulting. They're known for blending quantitative rigor with creative, hypothesis-driven thinking. Strong across strategy, digital transformation, and sustainability.",
      size: '~32,000 consultants globally',
      headquartered: 'Boston, MA',
      notableFor: [
        'The BCG Growth-Share Matrix: one of the most famous business frameworks ever created',
        'BCG Henderson Institute publishes influential economic and business research',
        'Strong digital and tech consulting practice (BCG X)',
      ],
    },
    culture: {
      summary:
        "BCG is often described as slightly more collaborative and humane than McKinsey. Still rigorous and up-or-out, but with a reputation for stronger internal culture. They're proud of their diversity and inclusion track record.",
      traits: [
        'Hypothesis-driven problem solving: always asking "what do we believe and why?"',
        'More flexibility in how you solve a problem vs. McKinsey\'s "one way"',
        'Strong team cohesion. BCGers tend to genuinely like each other',
        'High travel expectations similar to McKinsey',
        'Known for hiring from a slightly broader set of schools than McKinsey',
      ],
    },
    pridedOn: {
      summary:
        'Innovation, ideas, and the breadth of their impact. BCG takes pride in being the "ideas firm" of consulting.',
      points: [
        'Original thinking: BCG is where many modern business frameworks were invented',
        'BCG X: their digital and tech venture building arm',
        'Strong sustainability and social impact practice',
        'Consistently top-ranked employer by Glassdoor and similar',
      ],
    },
    interview: {
      summary:
        'BCG uses a candidate-led case format, similar to Bain. You drive the structure and analysis. They also use a written case at some offices and a potential aptitude test depending on location.',
      format: [
        'Online assessment (Pymetrics or similar) at some offices',
        'First Round: 2–3 interviews, 45–60 min each (case + behavioral)',
        'Final Round: 3–4 interviews with Senior Partners and Managing Directors',
        'Some offices use a written case exercise',
      ],
      caseStyle:
        "Candidate-led. BCG expects you to lay out your structure upfront and drive the case. They're looking for hypothesis-driven thinking. Form a point of view early and update it as you get information.",
      tips: [
        'Open strong. Your initial structure signals everything to BCG interviewers',
        'Form and state a hypothesis before you have all the data',
        'Quantify everything you can. BCG loves numbers',
        'The behavioral component ("tell me about a time you led through ambiguity") is weighted heavily',
      ],
    },
  },
  {
    slug: 'bain',
    name: 'Bain & Company',
    tier: 'MBB',
    tagline: 'The results firm. Best culture in MBB. Where "Bainies" actually love working.',
    about: {
      overview:
        "Bain is the third MBB firm but consistently ranks first in employee satisfaction. They're known for private equity due diligence, a results-delivery focus, and a culture where people actually want to be. They're smaller and more intimate than McKinsey or BCG.",
      size: '~12,000 consultants globally',
      headquartered: 'Boston, MA',
      notableFor: [
        'The dominant firm in private equity due diligence, with a huge PE client base',
        'Bain Capital (separate firm, but founded by Bain alums)',
        '#1 rated employer on Glassdoor, multiple years running',
      ],
    },
    culture: {
      summary:
        'The warmest and most team-oriented culture in MBB. "Bainies" have a reputation for genuinely caring about their colleagues. Still demanding and up-or-out, but with much stronger emphasis on team cohesion and morale.',
      traits: [
        '"One Bain" mentality: firm-wide collaboration over internal competition',
        'Results-focused: they measure success by client outcomes, not deliverables',
        'Strong apprenticeship culture. Senior people invest in junior development',
        'The social culture is real. Bain teams actually socialize',
        'Slightly more PE-heavy work environment than the other MBBs',
      ],
    },
    pridedOn: {
      summary:
        'Culture, results delivery, and the PE franchise. Bain takes pride in being the firm where you actually want to work.',
      points: [
        'Consistently #1 in employee satisfaction across all consulting firms',
        'PE due diligence dominance. Most PE firms have a Bain relationship',
        'The "Bain Fit": they hire for personality and team chemistry as much as intellect',
        'Alumni network in PE, growth equity, and corporate strategy',
      ],
    },
    interview: {
      summary:
        'Bain uses a candidate-led case format. The fit interview ("Bain Fit") is taken extremely seriously. They are genuinely evaluating whether they want to work with you. Cases are often market sizing and profitability.',
      format: [
        'First Round: 2 interviews, 45 min each (case + Bain Fit behavioral)',
        'Final Round: 3 interviews with Partners and Senior Managers',
        'Written case exercise at some offices',
      ],
      caseStyle:
        'Candidate-led, conversational. Bain interviewers often make cases feel more like a dialogue than an exam. They want to see how you think and communicate, not whether you can perform the perfect MECE structure.',
      tips: [
        'The Bain Fit interview is as important as the case. Have sharp, specific stories',
        'Show personality. Bain is literally evaluating "do I want to work with this person"',
        'Practice conversational casing, not robotic framework recitation',
        'Know their PE work. "Why Bain" needs to reference their PE focus specifically',
      ],
    },
  },

  // ─── Tier 2 / Big 4 Strategy ───────────────────────────────────────────────
  {
    slug: 'oliver-wyman',
    name: 'Oliver Wyman',
    tier: 'Tier 2 / Big 4 Strategy',
    tagline: 'The intellectually rigorous financial services powerhouse.',
    about: {
      overview:
        'Oliver Wyman is a top-tier strategy consulting firm owned by Marsh McLennan, with an outsized reputation in financial services, payments, insurance, and risk. They compete directly with MBB for financial services mandates and often win on depth of expertise.',
      size: '~7,000 consultants globally',
      headquartered: 'New York, NY',
      notableFor: [
        'Dominant financial services consulting practice: banks, insurers, asset managers, fintechs',
        'OW\'s annual Global Risks Report (produced with WEF) is read by world leaders',
        'Published the MMC Global Risks Report alongside Marsh & McLennan',
      ],
    },
    culture: {
      summary:
        'Intellectual, collegial, and sector-specialized. OW has a flat hierarchy relative to MBB and a reputation for putting smart people in front of senior clients early. The financial services depth is unmatched.',
      traits: [
        'Sector specialization from day one. You\'ll be placed in a practice area early',
        'Smaller firm means faster client exposure and more ownership on projects',
        'Strong academic culture, with analysts from top schools across all majors',
        'Less structured than MBB. More entrepreneurial feel at the project level',
        'New York culture dominates, though offices in major financial centers globally',
      ],
    },
    pridedOn: {
      summary:
        'Depth over breadth. OW is proud of being the best in the world at what they focus on, not the biggest.',
      points: [
        'Financial services expertise that rivals or exceeds MBB in the sector',
        'High-impact, senior-level work for the world\'s largest financial institutions',
        'Early responsibility. Analysts run real analysis for C-suite clients',
        'Strong exit opportunities into PE, fintech, and banking',
      ],
    },
    interview: {
      summary:
        'OW uses a case interview format similar to MBB. The behavioral component tests for intellectual curiosity and sector interest. They want people who genuinely care about financial services.',
      format: [
        'First Round: 2–3 interviews (case + behavioral)',
        'Final Round: 3 interviews with Partners and Principals',
        'HireVue or phone screen may precede first round for campus recruiting',
      ],
      caseStyle:
        'Candidate-led cases, often with a financial services or quantitative slant. Expect profitability problems, market entry in FS, or insurance pricing. Show comfort with numbers and financial concepts.',
      tips: [
        'Know financial services: what a bank does, how insurance works, what payments is',
        '"Why OW" must reference their financial services depth specifically. Generic answers fail',
        'Demonstrate intellectual curiosity about the industry, not just the firm',
        'Networking matters a lot at OW. Get a referral if you can',
      ],
    },
  },
  {
    slug: 'strategy-and',
    name: 'Strategy&',
    tier: 'Tier 2 / Big 4 Strategy',
    tagline: 'PwC\'s strategy arm. Operational strategy at global scale.',
    about: {
      overview:
        'Strategy& (formerly Booz & Company) is PwC\'s dedicated strategy consulting arm. They focus on strategy that connects to execution, bridging high-level advisory with PwC\'s vast implementation capabilities. Strong in industrial, government, and technology sectors.',
      size: '~3,000 strategy professionals globally (part of PwC\'s ~370,000)',
      headquartered: 'New York, NY (global presence through PwC network)',
      notableFor: [
        '"Fit for Growth": their proprietary framework for cost reduction and growth strategy',
        'Long history as Booz & Company (founded 1914) before PwC acquisition',
        'Strong Middle East and government practice',
      ],
    },
    culture: {
      summary:
        'More corporate than pure-play strategy firms due to PwC integration. Collaborative, with access to PwC\'s global network and implementation muscle. Good work-life balance relative to MBB.',
      traits: [
        'Corporate and structured. PwC culture permeates',
        'Emphasis on strategy-to-execution (not just pure strategy)',
        'Better hours than MBB in most offices',
        'Access to PwC\'s massive client base and cross-selling opportunities',
        'Team-oriented, less up-or-out pressure than MBB',
      ],
    },
    pridedOn: {
      summary:
        'The ability to take strategy all the way through to execution, something pure-play strategy firms struggle with.',
      points: [
        '"Fit for Growth" methodology: a recognized framework in the industry',
        'Global scale through PwC with presence in markets competitors can\'t reach',
        'Integration of strategy advisory with deep implementation support',
        'Strong government and public sector practice globally',
      ],
    },
    interview: {
      summary:
        'Case-driven interviews similar to other strategy firms, with behavioral rounds. The process varies by office and practice. May include group exercises through PwC pipelines.',
      format: [
        'Online assessment (similar to other Big 4)',
        'First Round: 2 interviews (case + behavioral)',
        'Final Round: 2–3 Partner interviews',
        'Possible group case exercise at some offices',
      ],
      caseStyle:
        'Candidate-led. Cases often involve operational strategy, market entry, or cost optimization. Expect questions that connect strategy to implementation.',
      tips: [
        '"Why Strategy&" should differentiate from MBB. Lean into strategy-through-execution',
        'Show interest in their industry focus (industrials, tech, or government depending on office)',
        'PwC integration is an asset. Talk about how you\'d leverage the broader firm',
        'Behavioral rounds emphasize teamwork and communication, not just leadership',
      ],
    },
  },
  {
    slug: 'ey-parthenon',
    name: 'EY-Parthenon',
    tier: 'Tier 2 / Big 4 Strategy',
    tagline: 'EY\'s strategy arm. Strong in education, healthcare, and PE advisory.',
    about: {
      overview:
        'EY-Parthenon is EY\'s strategy consulting practice, created through the acquisition of Parthenon Group. They specialize in strategy for complex, regulated industries, particularly education, healthcare, private equity portfolio work, and financial services.',
      size: '~9,000 professionals globally (part of EY\'s broader advisory)',
      headquartered: 'Boston, MA (historical Parthenon roots)',
      notableFor: [
        'Dominant in education sector consulting (K-12, higher ed, EdTech)',
        'Strong private equity portfolio company advisory',
        'Healthcare strategy practice competes with specialty boutiques',
      ],
    },
    culture: {
      summary:
        'More accessible and less hierarchical than MBB. EY backing brings structure and process. Good entry point into strategy consulting for non-target students given broader recruiting scope.',
      traits: [
        'Sector-specialized teams with genuine industry expertise',
        'More structured recruiting process through EY campus programs',
        'Collaborative, with EY\'s "better questions" and inclusive culture values',
        'Better hours than MBB on average',
        'Good mentorship and development programs',
      ],
    },
    pridedOn: {
      summary:
        'Deep sector specialization in industries most strategy firms underserve, backed by EY\'s global infrastructure.',
      points: [
        'Education sector: no firm has deeper relationships in K-12 and higher ed',
        'PE portfolio advisory: strong demand from private equity clients',
        'Social impact work: genuine practice in nonprofit and public sector strategy',
        'EY\'s global network for cross-border strategy mandates',
      ],
    },
    interview: {
      summary:
        'Case interviews with behavioral rounds. Often routes through EY campus recruiting channels. Cases may have an education or healthcare slant depending on the office.',
      format: [
        'EY online assessment (HireVue or similar)',
        'First Round: 2 interviews (case + behavioral)',
        'Final Round: 2–3 interviews with senior staff',
      ],
      caseStyle:
        'Candidate-led. Expect cases in their core sectors: education market sizing, healthcare provider strategy, or PE due diligence scenarios.',
      tips: [
        'Know their three focus sectors (education, healthcare, PE). Pick one to go deep on',
        'EY campus recruiting processes are more structured. Follow the process carefully',
        '"Why EY-Parthenon" should reference their sector specialization, not generic strategy',
        'Networking within EY\'s university ambassador programs can help non-targets',
      ],
    },
  },
  {
    slug: 'kearney',
    name: 'Kearney',
    tier: 'Tier 2 / Big 4 Strategy',
    tagline: 'Operations and procurement experts with a global strategy practice.',
    about: {
      overview:
        'Kearney (formerly A.T. Kearney) is a global strategy and management consulting firm with deep expertise in operations, procurement, and supply chain, areas where they often outcompete MBB. They also do significant sustainability and digital transformation work.',
      size: '~5,500 consultants globally',
      headquartered: 'Chicago, IL',
      notableFor: [
        'Procurement and supply chain consulting is world-class. Clients come to them specifically for this',
        'Strong retail and consumer goods practice',
        'Annual Global Retail Development Index is widely cited',
      ],
    },
    culture: {
      summary:
        'Collaborative, egalitarian, and less hierarchical than MBB. Kearney consultants tend to be practical problem solvers who care about getting things done, not just writing the deck. Known for sustainability commitments.',
      traits: [
        'Less up-or-out pressure, with longer tenures at the consultant level',
        'Strong emphasis on diversity and sustainability (employee-owned firm)',
        'Midwest-rooted culture: practical, collegial, less status-conscious',
        'Global mobility is real, with genuine opportunities across 40+ offices',
        'Team-oriented with strong internal mentorship',
      ],
    },
    pridedOn: {
      summary:
        'Operational expertise that actually moves the needle, delivered by people who stay with clients through execution.',
      points: [
        'Operations and procurement depth that outcompetes MBB in the sector',
        'Employee-owned firm. Partners are financially invested in the long term',
        'Sustainability leadership: one of the first major firms with real ESG commitments',
        'Practical delivery focus: they measure impact, not just decks produced',
      ],
    },
    interview: {
      summary:
        'Case interviews with a heavier emphasis on operations and supply chain topics. Behavioral interviews emphasize collaborative leadership and practical problem solving.',
      format: [
        'First Round: 2 case interviews with behavioral components',
        'Final Round: 2–3 Partner interviews',
        'Written case or presentation exercise at some offices',
      ],
      caseStyle:
        'Candidate-led cases with operational flavor. Expect supply chain optimization, procurement strategy, or retail/consumer market entry. They value creative, practical solutions over textbook frameworks.',
      tips: [
        'Know basic supply chain and operations concepts. It\'s their bread and butter',
        '"Why Kearney" should reference their operations depth or specific practice areas',
        'Show collaborative leadership stories. Lone genius stories don\'t land here',
        'They value genuine interest over prestige-chasing; be authentic',
      ],
    },
  },
  {
    slug: 'lek',
    name: 'L.E.K. Consulting',
    tier: 'Tier 2 / Big 4 Strategy',
    tagline: 'Data-driven strategy boutique. Dominant in healthcare and private equity.',
    about: {
      overview:
        'L.E.K. is a global strategy consulting firm known for quantitative rigor, private equity due diligence, and deep sector expertise in healthcare, life sciences, and media. Smaller and more focused than MBB.',
      size: '~1,900 consultants globally',
      headquartered: 'Boston, MA (with strong London roots)',
      notableFor: [
        'PE due diligence is a core business. They\'re a go-to for growth equity and buyout funds',
        'Healthcare and life sciences strategy is particularly strong',
        'Founded in London in 1983, with strong international heritage',
      ],
    },
    culture: {
      summary:
        'Intellectually rigorous and data-intensive. L.E.K. is known for heavy quantitative work. Smaller size means faster learning and more exposure, but also more demands on individuals.',
      traits: [
        'Very quantitative. Expect to be in spreadsheets constantly',
        'Smaller teams mean more individual ownership and faster development',
        'More relationship-oriented than some firms. Clients come back repeatedly',
        'Boston culture: analytical, understated, high-output',
        'PE-heavy client base shapes a deal-oriented work style',
      ],
    },
    pridedOn: {
      summary:
        'Analytical depth, PE relationships, and sector specialization that larger firms can\'t match.',
      points: [
        'PE due diligence is a core strength, trusted by major buyout funds',
        'Healthcare strategy depth that rivals specialty boutiques',
        'Data-driven methodology: evidence over intuition',
        'Strong alumni network in PE, growth equity, and healthcare finance',
      ],
    },
    interview: {
      summary:
        'Case-heavy recruiting with quantitative emphasis. L.E.K. may use written cases at some offices. Expect market sizing and PE-style due diligence cases.',
      format: [
        'Phone or video screening',
        'First Round: 2–3 case interviews',
        'Final Round: 2–3 Partner cases',
        'Written case exercise at some offices',
      ],
      caseStyle:
        'Candidate-led, quantitative. Expect market sizing, profitability, and due diligence cases. They love math. Do not round or approximate unless asked to.',
      tips: [
        'Be comfortable with heavy quantitative work. Practice math-heavy cases',
        '"Why L.E.K." should reference PE advisory or healthcare. Don\'t be generic',
        'Research their recent work in healthcare or whichever sector you\'re targeting',
        'Show you can operate independently. They value self-starters on small teams',
      ],
    },
  },

  // ─── Big 4 Consulting ──────────────────────────────────────────────────────
  {
    slug: 'deloitte',
    name: 'Deloitte Consulting',
    tier: 'Big 4 Consulting',
    tagline: 'The largest consulting firm in the world. Unmatched breadth across industries.',
    about: {
      overview:
        "Deloitte Consulting is the world's largest consulting firm by revenue. They span strategy through implementation, from technology transformation and HR to supply chain and M&A advisory. A massive entry point for non-target students due to high volume and diverse practice areas.",
      size: '~170,000 in consulting globally (part of Deloitte\'s 457,000)',
      headquartered: 'New York, NY (global)',
      notableFor: [
        'SAP/ERP implementation: dominant player in enterprise technology',
        'Government consulting: one of the largest federal contractors',
        'Deloitte Insights publishes heavily-read industry research',
      ],
    },
    culture: {
      summary:
        "Large, diverse, and more corporate than boutique firms. Culture varies significantly by practice and office. Generally more inclusive and accessible to non-traditional backgrounds. Less up-or-out pressure.",
      traits: [
        'Culture varies dramatically by practice. Technology feels different from Strategy',
        'Large firm means more structure, process, and bureaucracy',
        'Better work-life balance than MBB in most practices',
        'Strong diversity and inclusion programs',
        'Internal mobility is real. Easier to switch practice areas than at smaller firms',
      ],
    },
    pridedOn: {
      summary: 'Scale, breadth, and the ability to bring end-to-end capabilities that no boutique can match.',
      points: [
        'Largest consulting firm globally, with depth in every industry and function',
        'Technology implementation at scale: SAP, Salesforce, cloud transformation',
        'Government practice: unique access to federal contracts and agencies',
        'Deloitte University (Westlake, TX): massive investment in training',
      ],
    },
    interview: {
      summary:
        'More structured and behavioral-heavy than MBB. Expect group interviews and case-light rounds. Strategy roles within Monitor Deloitte are more case-intensive.',
      format: [
        'Online assessment (numerical, verbal, situational)',
        'HireVue video interview',
        'First Round: 1–2 behavioral interviews, possible group case',
        'Final Round: 1–2 Partner/Principal interviews',
      ],
      caseStyle:
        'Lighter than MBB. Cases are often short business problems or group exercises. For Monitor Deloitte (strategy arm), cases are more rigorous and MBB-style.',
      tips: [
        'Behavioral prep is critical here. Lead with teamwork and leadership stories',
        'Know which practice you\'re targeting. The interview varies significantly',
        'For strategy roles (Monitor Deloitte), prepare MBB-level cases',
        'Group exercises test how you collaborate, not just what you know',
      ],
    },
  },
  {
    slug: 'pwc',
    name: 'PwC Advisory',
    tier: 'Big 4 Consulting',
    tagline: 'Deals, risk, and transformation. Strong in financial services and M&A advisory.',
    about: {
      overview:
        'PwC\'s consulting and advisory practice spans deals advisory, risk consulting, management consulting, and digital transformation. Strong in financial services, M&A, and regulatory work due to PwC\'s accounting and audit heritage.',
      size: '~100,000+ in advisory globally (part of PwC\'s 370,000)',
      headquartered: 'New York, NY (global)',
      notableFor: [
        'Deals Advisory: strong M&A, restructuring, and valuation work',
        'Risk Consulting: compliance, internal audit, regulatory advisory',
        'Digital transformation through their alliance with Salesforce and SAP',
      ],
    },
    culture: {
      summary:
        'Professional, structured, and process-driven. PwC culture emphasizes doing things the right way. Compliance and risk-mindedness permeate even the consulting side.',
      traits: [
        'More compliance-oriented culture than pure strategy firms',
        'Large firm bureaucracy. Decisions move through layers',
        'Strong mentorship and structured career development programs',
        'Good work-life balance relative to MBB',
        'Emphasis on "purpose". PwC has strong values and community messaging',
      ],
    },
    pridedOn: {
      summary:
        'Trustworthiness, scale, and the combination of advisory and implementation capabilities.',
      points: [
        'Trusted by boards and audit committees. Independence and integrity are core',
        'M&A advisory backed by strong financial due diligence capabilities',
        'Global network across 157 countries for cross-border work',
        'Strong regulatory and risk practice as governments increase oversight',
      ],
    },
    interview: {
      summary:
        'Structured process with behavioral and case components. Often routes through PwC campus recruiting channels. Lighter case prep required vs. MBB unless targeting strategy roles.',
      format: [
        'Online application and assessment',
        'HireVue or video interview',
        'Assessment center or in-person interviews',
        'Partner interview in final round',
      ],
      caseStyle:
        'Lighter case load than MBB. More business scenario questions than structured cases. Deals and risk roles are more technical. Expect financial modeling or regulatory knowledge questions.',
      tips: [
        'Behavioral prep is the priority. Lead with impact stories',
        'Know the difference between PwC Advisory practices (Consulting vs. Deals vs. Risk)',
        'Show comfort with structure and process. PwC rewards methodical thinkers',
        'Follow the campus recruiting timeline carefully. It\'s structured and unforgiving',
      ],
    },
  },
  {
    slug: 'kpmg',
    name: 'KPMG Advisory',
    tier: 'Big 4 Consulting',
    tagline: 'Risk, regulatory, and advisory at global scale.',
    about: {
      overview:
        'KPMG\'s advisory practice spans management consulting, deal advisory, risk consulting, and government advisory. Strong in financial risk, regulatory compliance, and tax advisory, areas where their audit heritage gives them credibility.',
      size: '~30,000+ in advisory globally (part of KPMG\'s 236,000)',
      headquartered: 'New York, NY (global)',
      notableFor: [
        'Financial risk and regulatory advisory, particularly strong post-2008',
        'Government advisory: strong federal and state government client base',
        'Audit-adjacent consulting gives unique regulatory credibility',
      ],
    },
    culture: {
      summary:
        'Professional, risk-conscious, and collaborative. KPMG tends to be the most conservative of the Big 4 in culture. Reflects their audit-first identity.',
      traits: [
        'Compliance-minded culture even in advisory practices',
        'Collaborative and process-driven. Consensus matters',
        'Good work-life balance compared to MBB',
        'Strong diversity programs and inclusive culture reputation',
        'More bureaucratic than boutique firms. Larger decisions take time',
      ],
    },
    pridedOn: {
      summary:
        'Risk expertise, regulatory credibility, and the trust of financial institutions and governments.',
      points: [
        'Financial risk advisory: banks trust KPMG specifically because of audit heritage',
        'Government and public sector consulting at federal and state levels',
        'Tax advisory integration makes KPMG uniquely positioned for M&A and restructuring',
        'KPMG Ignition centers: investments in digital and data capabilities',
      ],
    },
    interview: {
      summary:
        'Behavioral-heavy recruiting similar to other Big 4. Online assessments, group exercises, and Partner interviews. Case prep is less intense than MBB.',
      format: [
        'Online assessment (numerical, verbal, situational)',
        'Video interview or HireVue',
        'Assessment center with group and individual rounds',
        'Partner or Managing Director final interview',
      ],
      caseStyle:
        'Light case load. More situational judgment and business scenario questions. Risk and regulatory roles may test specific technical knowledge.',
      tips: [
        'Lead with compliance, structure, and attention to detail in behavioral stories',
        'Research KPMG\'s key practice areas before your interview',
        'Show genuine interest in risk or regulatory topics. It matters here',
        'Group exercises are important. Demonstrate collaborative leadership',
      ],
    },
  },
  {
    slug: 'ey',
    name: 'EY Consulting',
    tier: 'Big 4 Consulting',
    tagline: 'Transformation, technology, and strategy at Big 4 scale.',
    about: {
      overview:
        'EY\'s consulting practice spans technology transformation, business consulting, strategy, and risk advisory. EY-Parthenon (strategy arm) is separate. The broader EY consulting practice focuses on digital, operations, and workforce transformation.',
      size: '~80,000+ in consulting globally (part of EY\'s 395,000)',
      headquartered: 'London (global, New York for US)',
      notableFor: [
        'Digital transformation: strong in cloud, AI, and enterprise tech',
        'Workforce and HR consulting through People Advisory Services',
        'Finance transformation and operational consulting',
      ],
    },
    culture: {
      summary:
        'EY is known for "building a better working world". Their purpose statement permeates the culture. More inclusive and collaborative than MBB, with a genuine commitment to diversity.',
      traits: [
        '"Better questions" culture: curiosity and inclusion are real cultural values',
        'Strong commitment to diversity and belonging',
        'Large firm structure with significant bureaucracy',
        'Technology-forward. EY invests heavily in digital upskilling',
        'More work-life balance than MBB in most practices',
      ],
    },
    pridedOn: {
      summary:
        'Purpose, inclusion, and the ability to combine strategy advisory with large-scale transformation.',
      points: [
        'Genuine inclusion programs backed by real investment',
        'Digital and technology transformation at enterprise scale',
        'EY\'s global network enables cross-border transformation programs',
        'People Advisory Services: HR and workforce consulting is world-class',
      ],
    },
    interview: {
      summary:
        'Structured campus recruiting process. Behavioral-heavy with online assessments. Cases are lighter than MBB unless applying to EY-Parthenon specifically.',
      format: [
        'Online application and digital assessment',
        'Video interview (HireVue-style)',
        'Assessment center or campus interview rounds',
        'Partner or Senior Manager final round',
      ],
      caseStyle:
        'Light cases, situational questions. For EY-Parthenon strategy roles, prep MBB-level cases. For broader EY consulting, behavioral prep is the priority.',
      tips: [
        'Lead with collaboration and "better questions". Show genuine curiosity',
        'Know whether you\'re targeting EY Consulting vs. EY-Parthenon (very different)',
        'Diversity and purpose resonate here. Be authentic about your "why"',
        'Digital and technology interest will help in most practices',
      ],
    },
  },

  // ─── Ops & Turnaround ──────────────────────────────────────────────────────
  {
    slug: 'alvarez-and-marsal',
    name: 'Alvarez & Marsal',
    tier: 'Ops & Turnaround',
    tagline: 'The turnaround specialists. Where you go when a company is on fire.',
    about: {
      overview:
        "A&M is the premier turnaround and performance improvement firm. They are brought in when companies are in distress, restructuring, or need rapid operational improvement. Famous for leading the Lehman Brothers bankruptcy, the largest in US history.",
      size: '~10,000+ professionals globally',
      headquartered: 'New York, NY',
      notableFor: [
        'Led the Lehman Brothers bankruptcy administration: defining moment in firm history',
        'A&M is called in by PE firms and boards when performance must improve immediately',
        'Strong compensation: A&M pays among the best in consulting',
      ],
    },
    culture: {
      summary:
        'Intense, results-driven, and no-nonsense. A&M consultants are operators, not just advisors. They sit with clients through execution. High compensation, high demands, fast-paced.',
      traits: [
        '"Operators not advisors": A&M people get their hands dirty',
        'Crisis mentality: decisions move fast under pressure',
        'High compensation, high expectations',
        'Less structured than Big 4. Entrepreneurial within projects',
        'Strong performance culture with clear metrics for success',
      ],
    },
    pridedOn: {
      summary:
        'Results under pressure. A&M is proud of being the firm that shows up when things are hardest.',
      points: [
        'Lehman Brothers: the most high-profile crisis management in recent history',
        'Compensation: one of the highest-paying consulting firms globally',
        'Rapid execution: no other firm is faster at diagnosing and fixing operations',
        'Sector depth in healthcare, financial services, and consumer retail',
      ],
    },
    interview: {
      summary:
        'Less case-driven than MBB, more situational and operational. They want to see how you think through real business problems, not framework recitation.',
      format: [
        'First Round: 1–2 behavioral and situational interviews',
        'Final Round: 2–3 Principal or Managing Director interviews',
        'Case exercises tend to be more practical and operations-focused',
      ],
      caseStyle:
        'Operational cases: cost reduction, process improvement, restructuring scenarios. Less MECE framework focus, more "what would you actually do" thinking.',
      tips: [
        'Show you can execute, not just advise. Operations and implementation interest matters',
        'Demonstrate comfort with ambiguity and fast-paced environments',
        '"Why A&M" needs to reference crisis/turnaround work specifically',
        'Compensation is competitive. Don\'t be afraid to express that as a factor',
      ],
    },
  },
  {
    slug: 'alixpartners',
    name: 'AlixPartners',
    tier: 'Ops & Turnaround',
    tagline: 'Performance improvement when speed is everything.',
    about: {
      overview:
        'AlixPartners is a global consulting firm specializing in turnaround, restructuring, and performance improvement. They operate in crisis and time-sensitive situations, working alongside management to drive rapid results. Strong in automotive, aviation, and financial services.',
      size: '~3,000 professionals globally',
      headquartered: 'New York, NY',
      notableFor: [
        'GM and Chrysler restructuring during 2008–2009 auto crisis',
        'Major aviation restructuring work (multiple airline bankruptcies)',
        'AlixPartners Disruption Index: annual report on business disruption',
      ],
    },
    culture: {
      summary:
        'Intense, specialized, and deal-driven. AlixPartners attracts people who want to work on the hardest situations. Less defined career path than larger firms, but high ownership from day one.',
      traits: [
        'High-urgency work culture. Timelines are measured in weeks, not months',
        'Specialist expertise valued over generalist skills',
        'Smaller firm means more individual ownership and client exposure',
        'Flat-ish structure with significant Partner involvement in day-to-day',
        'Performance-driven compensation and promotion',
      ],
    },
    pridedOn: {
      summary:
        'Speed, expertise, and the ability to deliver measurable results in the most difficult situations.',
      points: [
        'GM/Chrysler: instrumental in saving two of the three US automakers',
        'Aviation restructuring expertise that no other firm can match',
        'Speed-to-impact: AlixPartners is brought in when time is the constraint',
        'Strong data analytics practice embedded in turnaround work',
      ],
    },
    interview: {
      summary:
        'Operational and situational interview process. Expect cases grounded in real business problems: cost reduction, process redesign, or restructuring scenarios.',
      format: [
        'Screening call with recruiter',
        'First Round: 1–2 operational case interviews',
        'Final Round: 2–3 Managing Director interviews',
      ],
      caseStyle:
        'Practical and operations-focused. They may give you real company scenarios and ask what you\'d do. Less framework recitation, more applied problem solving.',
      tips: [
        'Research their sector focus. Automotive or aviation cases are realistic',
        'Show operational and analytical chops, not just strategic thinking',
        'Express comfort with ambiguity and compressed timelines',
        '"Why AlixPartners" should reference their turnaround specialty, not consulting generally',
      ],
    },
  },
  {
    slug: 'fti',
    name: 'FTI Consulting',
    tier: 'Ops & Turnaround',
    tagline: 'Economic consulting, restructuring, and high-stakes advisory.',
    about: {
      overview:
        'FTI Consulting spans five segments: Corporate Finance & Restructuring, Forensic & Litigation Consulting, Economic Consulting, Technology, and Strategic Communications. A diversified advisory firm with deep expertise in high-stakes, often litigation-adjacent situations.',
      size: '~8,000+ professionals globally',
      headquartered: 'Washington, D.C.',
      notableFor: [
        'Public affairs and strategic communications alongside consulting',
        'Restructuring and insolvency practice is among the top globally',
        'Forensic and litigation consulting for major corporate disputes',
      ],
    },
    culture: {
      summary:
        'Professional and expert-driven. Culture varies significantly by practice. Corporate Finance feels different from Strategic Communications. Expert testimony and litigation work attract analytically precise professionals.',
      traits: [
        'Expert-witness culture in some practices: precision and defensibility matter',
        'Cross-functional firm. Practices operate somewhat independently',
        'Significant Washington, D.C. presence shapes public-sector orientation',
        'Less up-or-out than traditional consulting firms',
        'Strong commitment to professional development and certification',
      ],
    },
    pridedOn: {
      summary:
        'Cross-disciplinary expertise that sits at the intersection of legal, regulatory, and business advisory.',
      points: [
        'Unique combination: consulting + communications + economic + forensic',
        'Government and regulatory work backed by D.C. presence',
        'High-profile litigation support for major corporate cases',
        'Restructuring credibility backed by major mandate history',
      ],
    },
    interview: {
      summary:
        'Interview process varies by practice. Forensic and economic practices are more technical; strategic communications is behavioral-heavy. Generally lighter case prep than MBB.',
      format: [
        'Recruiter screening call',
        'Practice-specific technical or behavioral rounds',
        'Final round with Managing Director or Senior Director',
      ],
      caseStyle:
        'Varies by practice. Economic practices test analytical reasoning; corporate finance tests restructuring and financial knowledge; communications is behavioral and scenario-based.',
      tips: [
        'Know which FTI practice you\'re targeting. They are genuinely distinct',
        'Technical knowledge matters more here than at generalist firms',
        'Show interest in the intersection of business and legal/regulatory environments',
        'Networking within the specific practice beforehand is valuable',
      ],
    },
  },
  {
    slug: 'brg',
    name: 'Berkeley Research Group (BRG)',
    tier: 'Ops & Turnaround',
    tagline: 'Economic advisory, forensic accounting, and financial analysis.',
    about: {
      overview:
        'BRG is an independent consulting firm that provides expert testimony, economic analysis, financial consulting, and industry advisory. Strong in healthcare advisory, disputes, and financial regulatory work. Often competes with economic consulting boutiques.',
      size: '~1,500+ professionals globally',
      headquartered: 'Emeryville, CA (with major offices in NY, DC)',
      notableFor: [
        'Expert witness testimony in major litigation and regulatory matters',
        'Healthcare financial advisory and regulatory consulting',
        'Financial services regulatory and risk consulting',
      ],
    },
    culture: {
      summary:
        'Academic and analytical. BRG attracts professionals who enjoy deep analytical work and expert-level specialization. Smaller firm with significant individual ownership on engagements.',
      traits: [
        'Analytical rigor over client relationship management',
        'Expert-driven: having the right technical credentials matters',
        'Collaborative within small project teams',
        'Less hierarchical than Big 4',
        'Healthcare and regulatory expertise shapes culture across the firm',
      ],
    },
    pridedOn: {
      summary: 'Technical credibility, expert testimony reputation, and healthcare advisory depth.',
      points: [
        'Expert witness reputation in major litigation matters',
        'Healthcare financial advisory for hospitals, health systems, and payors',
        'Independence: as a non-Big-4 firm, they can take positions others can\'t',
        'Regulatory advisory: work across banking, insurance, and healthcare regulators',
      ],
    },
    interview: {
      summary:
        'Technical and analytical focus. Expect questions on quantitative reasoning and subject matter expertise depending on the practice. Less traditional case interview format.',
      format: [
        'Recruiter screening',
        'Technical interview with analytical exercises',
        'Principal or Managing Director interview',
      ],
      caseStyle:
        'Technical and analytical: quantitative reasoning, financial analysis, or economic problem solving depending on practice area.',
      tips: [
        'Technical preparation matters more than framework prep here',
        'Healthcare and financial services knowledge helps significantly',
        'Show comfort with data analysis and quantitative methods',
        'Express interest in expert-level specialization rather than generalist consulting',
      ],
    },
  },

  // ─── Economic & Litigation ─────────────────────────────────────────────────
  {
    slug: 'analysis-group',
    name: 'Analysis Group',
    tier: 'Economic & Litigation',
    tagline: 'Economic consulting with academic rigor. Where PhDs and analysts work alongside each other.',
    about: {
      overview:
        "Analysis Group is one of the largest economic consulting firms, providing rigorous analysis in litigation, regulatory, and business strategy matters. They work alongside law firms, corporations, and government agencies. Their staff includes economics PhDs and sharp analysts working in tandem.",
      size: '~1,000+ professionals across 14 offices',
      headquartered: 'Boston, MA',
      notableFor: [
        'Affiliated with Nobel Prize-winning economists as academic advisors',
        'Major antitrust, securities, and IP litigation support',
        'Strong healthcare and life sciences economic analysis',
      ],
    },
    culture: {
      summary:
        "Intellectual, collaborative, and academic. Analysis Group culture reflects their economics heritage: careful thinking, attention to methodology, and peer review of work product. A quieter, more analytical environment than strategy consulting.",
      traits: [
        'Academic rigor: work gets peer-reviewed like a research paper',
        'Collaborative. Analysts work closely with PhD economists and vice versa',
        'Less client-facing than strategy consulting for junior staff',
        'Analytical precision is the primary value',
        'Good work-life balance relative to strategy consulting',
      ],
    },
    pridedOn: {
      summary: 'Academic credibility, rigorous methodology, and trusted expert testimony.',
      points: [
        'Nobel laureate affiliations: credibility in court and regulation',
        'Methodologically defensible analysis: work holds up under cross-examination',
        'Healthcare economics depth that few competitors match',
        'Antitrust and securities analysis track record in high-profile cases',
      ],
    },
    interview: {
      summary:
        'Analytical and quantitative. Economic reasoning is tested directly. No traditional consulting case interviews. Expect problem sets, quantitative exercises, and discussions of economic concepts.',
      format: [
        'Resume screen and recruiter call',
        'Written analytical exercise or problem set',
        'Interviews with analysts and economists (2–3 rounds)',
        'Final round with manager or VP',
      ],
      caseStyle:
        'Economic reasoning cases: antitrust market definition, damages calculation, regression interpretation. Shows conceptual economics knowledge, not business frameworks.',
      tips: [
        'Brush up on microeconomics, regression analysis, and antitrust concepts',
        'Show genuine interest in economic research, not just consulting',
        'Strong GPA and quantitative coursework is especially valued here',
        'Research a recent case or analysis AG published and discuss it',
      ],
    },
  },
  {
    slug: 'nera',
    name: 'NERA Economic Consulting',
    tier: 'Economic & Litigation',
    tagline: 'Quantitative economic analysis for the world\'s most complex disputes.',
    about: {
      overview:
        'NERA (National Economic Research Associates) is one of the oldest and most respected economic consulting firms, owned by Marsh McLennan. Specializes in antitrust, financial economics, and regulatory consulting. Strong in securities litigation and damages analysis.',
      size: '~750+ professionals globally',
      headquartered: 'White Plains, NY (effectively New York-based)',
      notableFor: [
        'Securities class action damages: a top firm for securities litigation support',
        'One of the oldest economic consulting firms (founded 1961)',
        'Antitrust and competition economics for regulators and corporations',
      ],
    },
    culture: {
      summary:
        'Academic and professional. NERA attracts economists and analysts who want to do serious quantitative work in a professional services context. Culture emphasizes methodological rigor and expert credibility.',
      traits: [
        'Heavily quantitative and econometric',
        'PhD economists drive intellectual direction; analysts execute analysis',
        'Less hierarchical than Big 4. Merit and technical contribution matter most',
        'Long engagement relationships with repeat clients (law firms, corporations)',
        'Good work-life balance relative to strategy consulting',
      ],
    },
    pridedOn: {
      summary: 'Longevity, credibility, and technical excellence in economic analysis.',
      points: [
        'Six decades of economic consulting: trusted by regulators, courts, and corporations',
        'Securities litigation damages analysis: among the most cited in major cases',
        'Antitrust economics: regulators rely on NERA analysis in merger reviews',
        'Marsh McLennan backing gives global infrastructure',
      ],
    },
    interview: {
      summary:
        'Quantitative and economics-focused. Expect analytical exercises and discussions of economic concepts. The interview process looks more like an academic job talk than a consulting case.',
      format: [
        'Resume screen focused on GPA and quantitative background',
        'Analytical exercise or written problem set',
        'Interviews with senior analysts and economists',
        'Final round with VP or Director',
      ],
      caseStyle:
        'Damages calculation, regression exercises, or antitrust market analysis. Tests applied economic reasoning, not consulting frameworks.',
      tips: [
        'Strong quantitative background and economics coursework is required',
        'Know basic securities law concepts and antitrust principles',
        'Show that you find economic research genuinely interesting',
        'Prepare to discuss your most quantitative academic or professional work',
      ],
    },
  },
  {
    slug: 'cra',
    name: 'Charles River Associates (CRA)',
    tier: 'Economic & Litigation',
    tagline: 'Competition economics, life sciences strategy, and expert testimony.',
    about: {
      overview:
        "CRA is a global consulting firm specializing in economic and financial analysis, applied for litigation, regulation, and business strategy. Strong in competition/antitrust economics and life sciences consulting, the latter being a significant differentiator.",
      size: '~1,000+ staff globally',
      headquartered: 'Boston, MA',
      notableFor: [
        'Life sciences commercial strategy alongside economic consulting',
        'Competition economics and merger review support for corporations and regulators',
        'Expert witness testimony in major antitrust and IP matters',
      ],
    },
    culture: {
      summary:
        'Collaborative and intellectually honest. CRA has a dual identity, economic consulting and life sciences strategy, which creates an interesting, somewhat hybrid culture. Analytical rigor is the common thread.',
      traits: [
        'Dual identity: economic rigor + life sciences commercial expertise',
        'Collaborative teams; junior staff contribute meaningfully from early on',
        'Academic culture in economic practices; more strategy consulting feel in LS',
        'International presence with European competition economics strength',
        'Good work-life balance in most practices',
      ],
    },
    pridedOn: {
      summary: 'Competition economics depth, life sciences expertise, and international regulatory credentials.',
      points: [
        'European competition economics: strong relationships with EC and national regulators',
        'Life sciences commercial consulting: pharma, biotech, and device clients',
        'Expert testimony credibility backed by economist affiliates',
        'Dual service offering differentiates from pure economic consulting competitors',
      ],
    },
    interview: {
      summary:
        'Practice-specific interviews. Competition economics is analytical and economics-focused; life sciences may include business strategy cases. Quantitative ability is tested across practices.',
      format: [
        'Resume screen and recruiter conversation',
        'Written analytical or case exercise',
        '2–3 interview rounds with principals and VPs',
        'Final round with Managing Principal',
      ],
      caseStyle:
        'Competition practices: economic analysis, market definition, damages. Life sciences: market entry, pricing strategy, commercial launch cases with clinical overlay.',
      tips: [
        'Know which CRA practice you\'re targeting. Competition and LS are very different',
        'Life sciences interest: brush up on pharma commercialization and drug pricing',
        'Competition interest: understand antitrust law and merger review processes',
        'Show quantitative ability. GPA and coursework background are heavily weighted',
      ],
    },
  },
  {
    slug: 'cornerstone-research',
    name: 'Cornerstone Research',
    tier: 'Economic & Litigation',
    tagline: 'Expert analysis for high-stakes litigation. Where finance and economics meet the courtroom.',
    about: {
      overview:
        'Cornerstone Research provides economic and financial analysis for litigation, regulatory proceedings, and business disputes. They work almost exclusively supporting law firms and their corporate clients in complex, high-value cases. Strong reputation for securities and financial economics.',
      size: '~900+ professionals across 8 offices',
      headquartered: 'San Francisco, CA (with large NY and Boston offices)',
      notableFor: [
        'Securities fraud litigation: one of the top firms for defense analysis',
        'Academic affiliate network: senior economists from top universities serve as testifying experts',
        'Highly respected by the plaintiff and defense bar alike',
      ],
    },
    culture: {
      summary:
        'Meritocratic, analytical, and relatively flat. Cornerstone Research culture reflects their litigation support heritage: careful, precise, and willing to defend methodology. Less travel, more depth.',
      traits: [
        'Precision over speed. Their work gets scrutinized under oath',
        'Flat hierarchy: analysts contribute analytically from day one',
        'Excellent mentorship from PhD economists and experienced professionals',
        'Less client-facing for junior staff than strategy consulting',
        'Excellent work-life balance compared to MBB',
      ],
    },
    pridedOn: {
      summary: 'Academic credibility, methodological rigor, and trusted expert testimony in the highest-stakes matters.',
      points: [
        'Nobel laureate and leading academic economist affiliates',
        'Securities litigation expertise: trusted by major law firms and corporates for defense',
        'Methodological integrity: analysis must survive deposition and cross-examination',
        'Selective recruiting creates a high-quality, collegial team',
      ],
    },
    interview: {
      summary:
        'Rigorous academic-style interview. Expect quantitative exercises, economic reasoning problems, and significant weight on GPA and quantitative coursework.',
      format: [
        'Resume and GPA screen (they are explicit about academic standards)',
        'Written quantitative exercise',
        'Interviews with senior researchers and managers',
        'Final round with a Principal',
      ],
      caseStyle:
        'Financial economics, statistical analysis, securities valuation, or damages estimation. Tests applied reasoning, not consulting frameworks.',
      tips: [
        'GPA matters more here than at any other firm in this guide',
        'Quantitative coursework (econometrics, statistics, finance) should be prominent on your resume',
        'Know the basics of securities law and what damages calculation involves',
        'Show genuine interest in applied economics and litigation, not as a fallback',
      ],
    },
  },

  // ─── Industry-Specific ─────────────────────────────────────────────────────
  {
    slug: 'zs',
    name: 'ZS Associates',
    tier: 'Industry-Specific',
    tagline: 'Sales and marketing consulting for life sciences and healthcare.',
    about: {
      overview:
        'ZS Associates is a management consulting firm focused on sales and marketing strategy and operations, predominantly in life sciences (pharma, biotech, medical devices) and financial services. Known for combining data analytics with commercial strategy.',
      size: '~13,000+ professionals globally',
      headquartered: 'Evanston, IL (Chicago)',
      notableFor: [
        'Pharmaceutical salesforce optimization: the defining practice of the firm',
        'Medical affairs and market access strategy for drug launches',
        'Data and analytics capability embedded in every engagement',
      ],
    },
    culture: {
      summary:
        'Analytically rigorous and collaborative. ZS attracts people who want to go deep in life sciences or healthcare rather than broad generalists. Strong data culture with real quantitative work.',
      traits: [
        'Heavy data and analytics focus. Quantitative skills are table stakes',
        'Life sciences culture permeates. Clinical knowledge is valued',
        'Collaborative teams; junior staff run real analysis on real client problems',
        'Global and growing: significant expansion in India and globally',
        'Good for non-targets: recruits from a broader set of schools than MBB',
      ],
    },
    pridedOn: {
      summary: 'Life sciences depth and the combination of analytics with commercial strategy.',
      points: [
        'Pharmaceutical salesforce design: the go-to firm for pharma commercial operations',
        'Data analytics capability that rivals dedicated analytics firms',
        'Growth trajectory: one of the fastest-growing consulting firms of the last decade',
        'Social impact through healthcare market access work (affordability, access)',
      ],
    },
    interview: {
      summary:
        'Data-driven cases and behavioral interviews. Expect market sizing and analytics-heavy case scenarios, often with a pharma or healthcare flavor.',
      format: [
        'Online assessment (analytical)',
        'First Round: 1–2 case interviews with data/analytics component',
        'Final Round: 2–3 interviews with Managers and Principals',
      ],
      caseStyle:
        'Data-heavy cases: market sizing for a drug launch, salesforce optimization scenario, or market access problem. Show quantitative comfort alongside structured thinking.',
      tips: [
        'Know basic pharma commercialization: launch planning, sales rep deployment, payer dynamics',
        '"Why ZS" must reference life sciences or healthcare specifically',
        'Quantitative skills are critical. Practice data interpretation cases',
        'Non-target students do well here: ZS recruits from a broader universe',
      ],
    },
  },
  {
    slug: 'clearview',
    name: 'ClearView Healthcare Partners',
    tier: 'Industry-Specific',
    tagline: 'Life sciences strategy boutique. For those who want to go all-in on biopharma.',
    about: {
      overview:
        "ClearView is a specialized strategy consulting firm serving the life sciences industry: pharma, biotech, and medical devices. They work on drug development strategy, portfolio decisions, commercial strategy, and market assessment. A boutique with outsized client impact.",
      size: '~200+ professionals',
      headquartered: 'Boston, MA',
      notableFor: [
        'Drug development decision support: where to invest in the pipeline',
        'Market assessment for pre-launch and early launch products',
        'Deep clinical and commercial expertise that generalists can\'t match',
      ],
    },
    culture: {
      summary:
        'Small, intellectually driven, and specialized. ClearView feels like a think tank for biopharma strategy. Analysts are embedded in complex scientific and commercial problems from day one.',
      traits: [
        'Boutique size means significant individual ownership on projects',
        'Clinical and scientific knowledge is genuinely valued',
        'Analytical rigor combined with commercial creativity',
        'Tight-knit team. Everyone knows each other',
        'Strong exit opportunities into pharma strategy, PE, and biotech',
      ],
    },
    pridedOn: {
      summary: 'The deepest life sciences expertise in consulting. Trusted by the pharma industry\'s biggest strategic decisions.',
      points: [
        'Drug development portfolio strategy: companies bet billions on ClearView\'s analysis',
        'Clinical and commercial integration: rare ability to bridge both worlds',
        'Boutique intimacy: clients get senior attention on every engagement',
        'Strong alumni network in biopharma leadership and biotech',
      ],
    },
    interview: {
      summary:
        'Life sciences-focused cases and behavioral interviews. Expect clinical and commercial overlay in case scenarios. Genuine interest in science and biopharma is essential.',
      format: [
        'Resume screen with focus on life sciences coursework or experience',
        'First Round: 1–2 interviews with case and behavioral components',
        'Final Round: 2 interviews with senior staff',
      ],
      caseStyle:
        'Biopharma cases: market assessment for a new drug, pipeline prioritization, or commercial launch strategy. Clinical comfort is an asset.',
      tips: [
        'Life sciences background (biology, chemistry, biomedical engineering) is very helpful',
        'Know basic drug development stages and FDA approval process',
        '"Why ClearView" should reflect genuine passion for life sciences, not consulting generally',
        'Boutique means fit matters a lot. They\'re hiring people they\'ll sit next to every day',
      ],
    },
  },
  {
    slug: 'guidehouse',
    name: 'Guidehouse',
    tier: 'Industry-Specific',
    tagline: 'Public sector and government consulting at national scale.',
    about: {
      overview:
        'Guidehouse (formerly PwC Public Sector) is a management consulting firm focused on government, healthcare, and financial services. They serve federal agencies, defense, healthcare systems, and financial institutions, with a strong footprint in Washington, D.C.',
      size: '~17,000+ professionals globally',
      headquartered: 'McLean, VA (Washington, D.C. metro)',
      notableFor: [
        'One of the largest federal government contractors for advisory services',
        'Defense and national security consulting at the highest classification levels',
        'Healthcare regulation and public health advisory (significant COVID-era growth)',
      ],
    },
    culture: {
      summary:
        'Mission-driven, process-oriented, and diverse. Guidehouse attracts people who want to work on government and social impact challenges. D.C. culture dominates, policy-aware and process-savvy.',
      traits: [
        'Mission-driven: much of the work has public impact',
        'Security clearances are required for some practices. Background matters',
        'Process-oriented in line with government compliance standards',
        'Diverse team reflective of federal workforce priorities',
        'Good work-life balance; less intense than strategy consulting',
      ],
    },
    pridedOn: {
      summary: 'Public sector expertise and mission impact that no commercial firm can replicate.',
      points: [
        'Federal consulting scale: work across the full range of US agencies',
        'Defense and national security capabilities with clearance support',
        'Healthcare regulatory advisory in a heavily regulated and important sector',
        'Guidehouse Center for Public Impact: thought leadership on government effectiveness',
      ],
    },
    interview: {
      summary:
        'Behavioral-heavy with some case components. Government sector knowledge is helpful. Security clearance eligibility may be discussed for certain roles.',
      format: [
        'Online application and assessment',
        'Video interview',
        '1–2 rounds of behavioral and situational interviews',
        'Final round with Practice Leader or Director',
      ],
      caseStyle:
        'Government-flavored business scenarios. Less MECE-framework focus, more situational judgment and policy understanding.',
      tips: [
        'Genuine interest in public sector and government is required. Don\'t fake it',
        'Understanding of how government agencies work is valued',
        'Highlight any policy, regulatory, or government-adjacent experience',
        'D.C. networking is especially important here. Guidehouse hires relationship-first',
      ],
    },
  },
  {
    slug: 'stax',
    name: 'Stax',
    tier: 'Industry-Specific',
    tagline: 'Private equity due diligence and competitive intelligence boutique.',
    about: {
      overview:
        'Stax is a strategy consulting boutique known for commercial due diligence, competitive intelligence, and market research for private equity clients. They focus on helping PE funds understand markets before making investment decisions. Lean, focused, and PE-oriented.',
      size: '~300+ professionals',
      headquartered: 'Chicago, IL',
      notableFor: [
        'Commercial due diligence for mid-market and large-cap private equity',
        'Competitive intelligence research: customer interviews, expert calls, market analysis',
        'Flexible engagement model: faster and more cost-effective than MBB for DD',
      ],
    },
    culture: {
      summary:
        'Entrepreneurial, analytical, and client-service oriented. Stax is a boutique. Everyone wears multiple hats. Strong team culture with significant individual ownership early in your career.',
      traits: [
        'PE-client orientation shapes everything. Deals move fast, demands are high',
        'Entrepreneurial for a consulting firm. Leadership is accessible and involved',
        'Collaborative small teams with significant analyst ownership',
        'Research-intensive: customer interviews and primary research are central',
        'Good compensation for a boutique, with performance-linked upside',
      ],
    },
    pridedOn: {
      summary: 'Speed, rigor, and PE relationship depth that larger firms can\'t match on focused mandates.',
      points: [
        'Commercial due diligence excellence: PE funds trust Stax for deal-critical analysis',
        'Primary research capability: direct customer and expert interviews on tight timelines',
        'Speed-to-insight: they deliver DD faster than larger competitors',
        'Strong PE alumni network for post-consulting career placement',
      ],
    },
    interview: {
      summary:
        'Market-focused cases and behavioral interviews. Expect market sizing, competitive landscape, or DD scenario cases. Show commercial curiosity and PE familiarity.',
      format: [
        'Resume screen and recruiter call',
        'First Round: market sizing or commercial DD case + behavioral',
        'Final Round: 1–2 interviews with senior staff',
      ],
      caseStyle:
        'Market sizing and commercial DD: estimate market size, assess competitive dynamics, evaluate customer value proposition. Primary research orientation.',
      tips: [
        'Know what commercial due diligence is and why PE firms do it',
        '"Why Stax" needs to reference PE advisory and DD specifically',
        'Show interest in research and primary data gathering, not just frameworks',
        'Boutique size means fit matters. Show energy and enthusiasm clearly',
      ],
    },
  },
  {
    slug: 'bridgespan',
    name: 'Bridgespan Group',
    tier: 'Industry-Specific',
    tagline: 'Bain\'s nonprofit spinoff. Strategy consulting for social impact.',
    about: {
      overview:
        'Bridgespan is a nonprofit strategy consulting firm that works with nonprofits, foundations, and NGOs on their most critical strategic challenges. A Bain spinoff, they bring rigorous management consulting methodology to the social sector. Highly selective and mission-driven.',
      size: '~300+ professionals across 4 offices',
      headquartered: 'Boston, MA',
      notableFor: [
        'Social sector thought leadership: widely-cited research on nonprofit effectiveness',
        'Philanthropy advisory: work with the largest foundations on grant strategy',
        'Leadership development for nonprofit executives',
      ],
    },
    culture: {
      summary:
        'Mission-driven, rigorous, and values-oriented. Bridgespan combines Bain\'s consulting culture with genuine purpose. People work there because they care about social impact, and the organization holds everyone to that.',
      traits: [
        'Purpose is real: people genuinely care about the mission',
        'Bain heritage: analytical rigor and team-oriented culture',
        'More diverse and inclusive than most consulting firms',
        'Better work-life balance than for-profit consulting in most cases',
        'Deep collaboration with nonprofit clients and sector stakeholders',
      ],
    },
    pridedOn: {
      summary: 'Impact, rigor, and the unique application of management consulting to the world\'s most important problems.',
      points: [
        'Bain consulting methodology applied to nonprofits: a genuinely different offering',
        'Bridgespan Insights: thought leadership on nonprofit management is widely read',
        'Philanthropic advisory: working with donors deploying billions toward social good',
        'Alumni in nonprofit leadership, foundation roles, and public sector',
      ],
    },
    interview: {
      summary:
        'Case interviews similar to Bain, with strong behavioral emphasis on mission and leadership. Social sector knowledge and demonstrated commitment to impact is expected.',
      format: [
        'Resume screen (look for demonstrated social impact interest)',
        'First Round: case + behavioral interviews',
        'Final Round: 2–3 interviews with Managers and Partners',
      ],
      caseStyle:
        'Nonprofit and social sector cases: scale a successful program, evaluate a philanthropic strategy, or address a capacity challenge at an NGO. Apply Bain-style logic to social sector constraints.',
      tips: [
        'Genuine commitment to social impact is non-negotiable. They screen for it',
        'Know the nonprofit sector: how NGOs work, philanthropic models, funding constraints',
        '"Why Bridgespan" must be deeply authentic. Generic consulting answers won\'t work',
        'Volunteer experience or social sector work on your resume is very valuable',
      ],
    },
  },
];

export function getFirmBySlug(slug: string): FirmProfile | undefined {
  return FIRM_PROFILES.find((f) => f.slug === slug);
}

export function getFirmSlugByName(name: string): string | undefined {
  return FIRM_PROFILES.find((f) => f.name === name)?.slug;
}

// Map from the firm tier card firm names to slugs
export const FIRM_NAME_TO_SLUG: Record<string, string> = {
  'McKinsey': 'mckinsey',
  'BCG': 'bcg',
  'Bain': 'bain',
  'Oliver Wyman': 'oliver-wyman',
  'Strategy&': 'strategy-and',
  'EY-Parthenon': 'ey-parthenon',
  'Kearney': 'kearney',
  'L.E.K.': 'lek',
  'Deloitte': 'deloitte',
  'PwC': 'pwc',
  'EY': 'ey',
  'KPMG': 'kpmg',
  'Alvarez & Marsal': 'alvarez-and-marsal',
  'AlixPartners': 'alixpartners',
  'FTI': 'fti',
  'BRG': 'brg',
  'Analysis Group': 'analysis-group',
  'NERA': 'nera',
  'CRA': 'cra',
  'Cornerstone Research': 'cornerstone-research',
  'ZS': 'zs',
  'ClearView': 'clearview',
  'Guidehouse': 'guidehouse',
  'Stax': 'stax',
  'Bridgespan': 'bridgespan',
};
