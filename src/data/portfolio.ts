export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'AI Systems' | 'Publishing' | 'Tooling' | 'Mentorship';
  year: string;
  role: string;
  image?: string;
  imageAlt: string;
  featured?: boolean;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
  visualType?: 'image' | 'datasweeper';
}

export interface ExpertisePillar {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  lead: string;
  description: string;
  principles: string[];
  diagramNodes: {
    label: string;
    detail: string;
  }[];
}

export interface JourneyItem {
  index: string;
  title: string;
  context: string;
  description: string;
}

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/samrashafiq/',
  github: 'https://github.com/samra82',
  email: 'samrashafiq16@gmail.com',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_studio_monolith_1797849880245.jpg',
  alt: 'Minimalist dark architectural studio with stacked obsidian blocks, an optical glass prism refracting warm amber light, and drafting sheets',
};

export const FOCUS_STRIP = [
  {
    index: '01',
    title: 'AI Product Building',
    detail: 'Turning early hypotheses into working, resilient applications',
  },
  {
    index: '02',
    title: 'Startup Mentoring',
    detail: 'Helping emerging builders ship real-world AI solutions',
  },
  {
    index: '03',
    title: 'Agentic Systems & MCP',
    detail: 'Designing multi-step tool loops and structured context layers',
  },
  {
    index: '04',
    title: 'Human-AI Interaction',
    detail: 'Shaping interfaces grounded in cognitive clarity and trust',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'warraq',
    index: '01',
    title: 'Warraq (ورّاق)',
    subtitle: 'Digital publishing & RTL typesetting engine',
    category: 'Publishing',
    year: '2025',
    role: 'Product Builder & Engineer',
    image: '/src/assets/images/work_warraq_typeset_1797849879689.jpg',
    imageAlt: 'Overhead editorial photograph of dark archival paper sheets, abstract ink strokes, and a brushed brass divider on slate',
    featured: true,
    summary:
      'A specialized digital publishing and layout engine crafted to solve Right-to-Left (RTL) typography, ligature integrity, and print-ready page formatting for authors and publishers.',
    challenge:
      'Modern web layout engines often break delicate Arabic and Urdu ligatures, invert punctuation logic, or collapse column pacing when authors move between digital drafts and structured page spreads.',
    approach:
      'Architected a hybrid typesetting workflow combining a clean Next.js authoring interface with a Python and FastAPI layout backend dedicated to script fidelity, consistent bidirectional flow, and structured export.',
    outcome:
      'Gives independent publishers and multilingual authors a focused studio environment built around how RTL scripts naturally read and flow across pages.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI'],
    link: 'https://github.com/samra82',
    linkLabel: 'View on GitHub',
    visualType: 'image',
  },
  {
    id: 'frame2code',
    index: '02',
    title: 'Frame2Code',
    subtitle: 'Multimodal wireframe-to-interface builder',
    category: 'AI Systems',
    year: '2025',
    role: 'Creator & AI Engineer',
    image: '/src/assets/images/work_frame2code_wireframe_1797849881681.jpg',
    imageAlt: 'Overhead photograph of crisp white-ink architectural wireframe sketches on dark graphite tracing paper beside a matte black laptop',
    featured: false,
    summary:
      'Built for a Google DeepMind hackathon on Kaggle, Frame2Code transforms hand-drawn paper wireframes and rough UI sketches directly into clean, animated Next.js components using Gemini multimodal models.',
    challenge:
      'Bridging the gap between raw pen-and-paper cognitive thinking and production-ready interface code without losing spatial intent, rhythm, or hierarchy.',
    approach:
      'Designed a structured multimodal prompting and parsing pipeline that interprets layout geometry, component roles, and interaction cues from uploaded sketch images into semantic code.',
    outcome:
      'Demonstrates a practical human-AI creative loop where builders sketch naturally first and iterate quickly on real, editable frontend architecture.',
    stack: ['Gemini Multimodal API', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    link: 'https://github.com/samra82',
    linkLabel: 'Explore Repository',
    visualType: 'image',
  },
  {
    id: 'agentic-mcp-lab',
    index: '03',
    title: 'Agentic Systems & MCP Architecture',
    subtitle: 'Multi-step reasoning & context workflows',
    category: 'AI Systems',
    year: 'Ongoing',
    role: 'Research & Systems Design',
    image: '/src/assets/images/work_agentic_constellation_1797849883523.jpg',
    imageAlt: 'Fine-art photograph of suspended dark smoked-glass planes linked by taut brushed-brass filaments in an obsidian gallery',
    featured: false,
    summary:
      'An ongoing exploration into autonomous agent loops, Model Context Protocol (MCP) integrations, and intelligent automation patterns that stay predictable and useful in real product settings.',
    challenge:
      'Moving beyond fragile one-shot prompt demos into composable systems where models access external tools, verify intermediate steps, and respect human oversight.',
    approach:
      'Prototyping modular tool schemas, scoped context handoffs, and feedback loops that separate reasoning, execution, and interface presentation cleanly.',
    outcome:
      'Shapes both product architecture decisions and the practical frameworks shared with students and early-stage startup teams.',
    stack: ['MCP', 'Agent Loops', 'Python', 'TypeScript', 'Tool Orchestration'],
    link: 'https://github.com/samra82',
    linkLabel: 'Follow Experiments',
    visualType: 'image',
  },
  {
    id: 'mentorship-curriculum',
    index: '04',
    title: 'AI Builder Mentorship Studio',
    subtitle: 'Teaching practical AI & startup execution',
    category: 'Mentorship',
    year: 'Ongoing',
    role: 'AI Startup Mentor & Educator',
    image: '/src/assets/images/work_mentorship_seminar_1797849882810.jpg',
    imageAlt: 'Intimate evening studio seminar table in dark walnut lit by a warm pendant lamp with open notebooks and sketches',
    featured: false,
    summary:
      'Hands-on guidance for students and early-stage builders learning to translate technical AI concepts into scoped, user-tested applications that solve meaningful problems.',
    challenge:
      'Many learners understand isolated model APIs or tutorials but struggle with problem framing, product scoping, cognitive clarity, and shipping end-to-end systems.',
    approach:
      'Structured review sessions anchored around first-principles product thinking, iterative prototyping, crisp UI ergonomics, and candid architecture feedback.',
    outcome:
      'Helps emerging builders cross the gap from coursework and experiments to functional applications they can explain, ship, and grow.',
    stack: ['Product Scoping', 'System Design', 'Cognitive UX', 'Technical Teaching'],
    link: 'https://www.linkedin.com/in/samrashafiq/',
    linkLabel: 'Connect on LinkedIn',
    visualType: 'image',
  },
  {
    id: 'data-sweeper',
    index: '05',
    title: 'Data Sweeper',
    subtitle: 'Browser-friendly CSV & Excel cleanup utility',
    category: 'Tooling',
    year: '2024',
    role: 'Developer',
    imageAlt: 'Minimal geometric grid representing structured CSV and spreadsheet cleanup pipelines',
    featured: false,
    summary:
      'A lightweight Python and Streamlit utility built to inspect, clean, normalize, and convert messy CSV and Excel files into reliable datasets ready for analysis.',
    challenge:
      'Everyday data prep often forces non-technical teammates or students into repetitive spreadsheet edits before meaningful analysis can even begin.',
    approach:
      'Created an approachable interactive interface that streamlines deduplication, missing-value handling, column selection, and format conversion.',
    outcome:
      'A crisp utility demonstrating how small, thoughtfully crafted tools remove daily friction for learners and builders.',
    stack: ['Python', 'Streamlit', 'Pandas', 'Data Cleaning'],
    link: 'https://github.com/samra82',
    linkLabel: 'Inspect Source',
    visualType: 'datasweeper',
  },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'agentic',
    index: '01',
    title: 'Agentic Systems & MCP',
    shortLabel: 'Agentic & MCP',
    lead: 'Structured autonomy that earns human trust.',
    description:
      'Designing practical multi-step workflows where models use Model Context Protocol (MCP) tools cleanly, reason transparently over bounded state, and escalate judgment to people when ambiguity matters.',
    principles: [
      'Explicit tool boundaries over opaque monolithic prompts',
      'Deterministic validation around probabilistic outputs',
      'Observable step transitions that users can audit or guide',
    ],
    diagramNodes: [
      { label: 'User Intent', detail: 'Goal & constraints captured cleanly' },
      { label: 'Context Layer', detail: 'MCP resources & scoped memory' },
      { label: 'Action Loop', detail: 'Tool execution with verification' },
      { label: 'Human Review', detail: 'Refinement & final sign-off' },
    ],
  },
  {
    id: 'product',
    index: '02',
    title: 'AI Product Development',
    shortLabel: 'Product Building',
    lead: 'From technical possibility to everyday utility.',
    description:
      'Turning raw capabilities into coherent software products—starting with genuine user pain, carving a focused first version, and iterating on workflow speed rather than feature bloat.',
    principles: [
      'Anchor every AI feature to a concrete task outcome',
      'Ship thin vertical slices early to test real usage',
      'Balance latency, reliability, and interface calm',
    ],
    diagramNodes: [
      { label: 'Problem Frame', detail: 'Root friction & user mental model' },
      { label: 'Prototype', detail: 'Working vertical slice with real data' },
      { label: 'Evaluation', detail: 'Failure modes & clarity checks' },
      { label: 'Shipped Tool', detail: 'Scalable, maintainable UX' },
    ],
  },
  {
    id: 'hai',
    index: '03',
    title: 'Cognitive Thinking & Human-AI UX',
    shortLabel: 'Human-AI UX',
    lead: 'Interfaces built for how people actually think.',
    description:
      'Exploring how layout hierarchy, pacing, and interactive feedback reduce cognitive load—helping people collaborate with intelligent tools without losing creative authorship.',
    principles: [
      'Preserve user agency during generation and editing',
      'Reveal complexity progressively instead of all at once',
      'Treat typography and spacing as functional clarity tools',
    ],
    diagramNodes: [
      { label: 'Attention', detail: 'Calm hierarchy & clear focal anchor' },
      { label: 'Co-Creation', detail: 'Editable drafts over black boxes' },
      { label: 'Feedback', detail: 'Readable states & gentle guidance' },
      { label: 'Authorship', detail: 'Human judgment stays central' },
    ],
  },
  {
    id: 'mentoring',
    index: '04',
    title: 'Startup Mentoring & Teaching',
    shortLabel: 'Mentoring',
    lead: 'Helping emerging builders think like product owners.',
    description:
      'Working alongside students and early-stage teams to demystify modern AI stacks, sharpen technical communication, and convert classroom knowledge into tangible shipped work.',
    principles: [
      'Learn systems by building real artifacts, not just watching',
      'Scope ambitiously on insight and modestly on surface area',
      'Cultivate clear writing, architecture critique, and resilience',
    ],
    diagramNodes: [
      { label: 'Foundations', detail: 'Core concepts without hype' },
      { label: 'Framing', detail: 'Choosing problems worth solving' },
      { label: 'Build Critique', detail: 'Hands-on code & UX feedback' },
      { label: 'Launch Readiness', detail: 'Demo storytelling & iteration' },
    ],
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    index: '01',
    title: 'AI Startup Mentor & Educator',
    context: 'Students & Emerging Builders',
    description:
      'Teaching foundational and applied AI concepts while guiding founders and learners to shape clear problem statements, validate prototypes, and build confidence shipping production software.',
  },
  {
    index: '02',
    title: 'Product Builder — Warraq & Independent Labs',
    context: 'Early-Stage Products',
    description:
      'Hands-on full-stack building across publishing infrastructure (Warraq), multimodal developer tooling (Frame2Code), and structured workflow utilities—bridging interface craft with Python and TypeScript backends.',
  },
  {
    index: '03',
    title: 'Applied Research in Agentic Workflows',
    context: 'MCP · Intelligent Automation · Cognitive UX',
    description:
      'Continuously investigating how Model Context Protocol, multi-step agent architectures, and thoughtful interaction patterns come together to create dependable, human-centered AI tools.',
  },
];

export const MARQUEE_ITEMS = [
  'AI Product Building',
  'Startup Mentoring',
  'Agentic Systems',
  'Model Context Protocol',
  'Human-AI Interaction',
  'Warraq Publishing',
  'Cognitive Thinking',
  'Intelligent Automation',
];
