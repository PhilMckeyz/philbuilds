export type PageView = 'about' | 'projects';

export type ProjectDomain = 'all' | 'research' | 'voice' | 'chat' | 'audio';

export interface CorePillar {
  id: string;
  eyebrow: string;
  title: string;
  targetFilter: ProjectDomain;
}

export interface ProjectItem {
  id: 'intelligence-brief' | 'megan' | 'ada' | 'harmonystudio';
  domain: Exclude<ProjectDomain, 'all'>;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  tagVariant: 'default' | 'highest';
  alternateRow: boolean;
  reverseColumns: boolean;
  liveUrl: string;
  imageUrl: string;
  imageAlt: string;
  architecture: {
    eyebrow: string;
    title: string;
    summary: string;
    points: string[];
    technology: string;
  };
}

export const PROFILE = {
  name: 'PHILIP OWOLANA',
  displayHeading: '<philip owolana>',
  bioParagraphs: [
    'I bring a systems-engineering mindset grounded in my education in Information Technology at the Southern Alberta Institute of Technology (SAIT) in Calgary, Alberta, and my experience working across technology, operations, and artificial intelligence.',
    'At Invisible Technologies, I had the opportunity to work alongside frontier AI labs, contributing to the development of advanced AI models through large-scale human data operations, model training initiatives, and AI enablement programs. I progressed into operations leadership, overseeing teams, processes, and quality delivery across complex AI projects.',
    'Today, I build enterprise-level AI solutions for businesses, applying AI and workflow automation to practical business challenges. My focus is on designing intelligent systems that streamline manual processes, improve responsiveness, and help organizations operate more efficiently.',
    'My work combines systems thinking, operational leadership, an understanding of frontier AI development, and hands-on experience building AI-powered applications and automation solutions.',
  ],
  email: 'philipowolana@gmail.com',
  githubUrl: 'https://github.com/PhilMckeyz',
  githubHandle: 'PhilMckeyz',
  linkedinUrl: 'https://www.linkedin.com/in/philip-owolana-5a6398208/',
  linkedinLabel: 'Philip Owolana',
  footerTagline: 'PHILIP OWOLANA — AI OPERATIONS & SOLUTIONS',
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAimD-gRp6K2dK_99C7sV_cGr8IG9PFV0aHjGZzG9x8E8HCXKT_T3ewSgg8ciTc4ZdHJoLAMqIE4QRXKkcIcMivHJHdUAyFCgm0vWCBGP20xClT2GgQ-X1UuBOOUhK19z9s_fEpkcivQ6UxUztapCxQponowUpLW1PJX9w8k4_Vvi0VzWo-I6Tws0fcWcJknTBNOgGPsLE2mRdn25ntg_-D0tly1uwLKBiGuUqeSkOPIHr_T_qybvlfPw',
  portraitAlt: 'Black and white portrait of Philip Owolana',
} as const;

export const CORE_PILLARS: CorePillar[] = [
  {
    id: 'operations',
    eyebrow: '01 / LEADERSHIP',
    title: 'AI Operations',
    targetFilter: 'all',
  },
  {
    id: 'automation',
    eyebrow: '02 / WORKFLOWS',
    title: 'Automation',
    targetFilter: 'research',
  },
  {
    id: 'solutions',
    eyebrow: '03 / ENTERPRISE',
    title: 'AI Solutions',
    targetFilter: 'all',
  },
];

export const FILTER_OPTIONS: { id: ProjectDomain; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'research', label: 'Research Agent' },
  { id: 'voice', label: 'Voice Concierge' },
  { id: 'chat', label: 'Front-Desk AI' },
  { id: 'audio', label: 'Web Audio' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'intelligence-brief',
    domain: 'research',
    eyebrow: '01 / RESEARCH AGENT',
    title: 'Intelligence Brief',
    subtitle: 'AI-powered research and news briefing agent',
    description:
      'An AI research agent that gathers news and articles based on multiple user-defined keywords, researches relevant sources, and sends a summarized briefing by email. Powered by an n8n workflow connected to a front-end through webhooks.',
    tags: ['n8n', 'Webhooks', 'Email Delivery'],
    tagVariant: 'default',
    alternateRow: false,
    reverseColumns: false,
    liveUrl: 'https://intelligencebrief.vercel.app/',
    imageUrl: '/assets/aistudio/Intelligence-brief_7e1bca53.png',
    imageAlt: 'Black and white screenshot of the Intelligence Brief web application',
    architecture: {
      eyebrow: '01 / RESEARCH AGENT — CAPABILITIES',
      title: 'Intelligence Brief',
      summary:
        'Users submit multiple research keywords through the front-end, triggering an n8n webhook workflow that collects relevant sources, summarizes highlights, and delivers the briefing by email.',
      points: [
        'Accepts multiple research keywords.',
        'Collects relevant news and articles.',
        'Produces summarized research highlights.',
        'Delivers the briefing by email.',
        'Uses n8n webhooks to connect the front-end to the automation workflow.',
      ],
      technology:
        'n8n, webhooks, AI research and summarization, front-end integration, email delivery.',
    },
  },
  {
    id: 'megan',
    domain: 'voice',
    eyebrow: '02 / VOICE CONCIERGE',
    title: 'Megan',
    subtitle: 'AI concierge assistant for a wellness and counselling service',
    description:
      'An AI-powered concierge assistant designed to help clients book appointments with counsellors. Combines an ElevenLabs AI voice agent with n8n workflow automation, counsellor availability, and time-based booking logic to guide scheduling and send email confirmations.',
    tags: ['ElevenLabs', 'n8n', 'Workflow Automation'],
    tagVariant: 'highest',
    alternateRow: true,
    reverseColumns: true,
    liveUrl: 'https://assistantmegan.vercel.app/',
    imageUrl: '/assets/aistudio/Megan_f539b308.png',
    imageAlt: 'Black and white screenshot of the Megan AI concierge web application',
    architecture: {
      eyebrow: '02 / VOICE CONCIERGE — CAPABILITIES',
      title: 'Megan',
      summary:
        'Connects an ElevenLabs AI voice agent with n8n workflow automation so clients can check counsellor availability, schedule appointments with time-based logic, and receive email confirmations.',
      points: [
        'Interacts with clients as an AI concierge.',
        'Books appointments according to counsellor availability.',
        'Uses time-based scheduling logic.',
        'Sends email booking confirmations.',
      ],
      technology: 'ElevenLabs, n8n, workflow automation, email confirmation.',
    },
  },
  {
    id: 'ada',
    domain: 'chat',
    eyebrow: '03 / FRONT-DESK ASSISTANT',
    title: 'Ada — Tolu & Grant',
    subtitle: 'AI front-desk and discovery-call booking assistant',
    description:
      'An AI chatbot and front-desk assistant for Tolu & Grant, an accounting service. Provides an AI-powered first point of contact that helps prospective clients arrange a discovery call based on the accounting service they are requesting.',
    tags: ['AI Chatbot', 'Agent Workflows', 'n8n'],
    tagVariant: 'default',
    alternateRow: false,
    reverseColumns: false,
    liveUrl: 'https://tolugranttest.vercel.app/',
    imageUrl: '/assets/aistudio/Ada_agent_48e8b1b2.png',
    imageAlt: 'Black and white screenshot of Ada front-desk assistant on Tolu & Grant',
    architecture: {
      eyebrow: '03 / FRONT-DESK ASSISTANT — CAPABILITIES',
      title: 'Ada — Tolu & Grant',
      summary:
        'Acts as an AI-powered front desk for Tolu & Grant, identifying the requested accounting service through chat and routing prospective clients into the discovery-call booking workflow.',
      points: [
        'Acts as an AI front-desk assistant.',
        'Interacts with prospective clients through chat.',
        'Identifies the accounting service being requested.',
        'Supports discovery-call booking based on the requested service.',
      ],
      technology: 'AI chatbot and agent workflows, n8n workflow automation.',
    },
  },
  {
    id: 'harmonystudio',
    domain: 'audio',
    eyebrow: '04 / WEB AUDIO',
    title: 'HarmonyStudio',
    subtitle: 'A lightweight digital audio workstation for choir and vocal recording',
    description:
      'A DAW-lite web application designed to help choirs and vocalists record and listen to individual harmony parts. Uses browser-based Web Audio APIs and IndexedDB to support simple practice and coordination locally.',
    tags: ['Web Audio APIs', 'IndexedDB', 'Browser App'],
    tagVariant: 'highest',
    alternateRow: true,
    reverseColumns: true,
    liveUrl: 'https://harmonystudio-ebon.vercel.app/',
    imageUrl: '/assets/aistudio/harmony_studio_00fc4a6e.png',
    imageAlt: 'Black and white screenshot of the HarmonyStudio web application',
    architecture: {
      eyebrow: '04 / WEB AUDIO — CAPABILITIES',
      title: 'HarmonyStudio',
      summary:
        'A browser-based DAW-lite workspace enabling choirs and vocalists to record individual harmony parts, play them back for practice, and retain recordings locally with IndexedDB.',
      points: [
        'Records vocal and harmony parts.',
        'Plays back recorded parts for listening and practice.',
        'Uses web audio capabilities in the browser.',
        'Persists data with IndexedDB.',
      ],
      technology: 'Web Audio APIs, IndexedDB, browser-based application development.',
    },
  },
];
