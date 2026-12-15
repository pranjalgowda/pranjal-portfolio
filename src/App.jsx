import React, { useState, useEffect } from 'react';
import {
  Code2,
  Terminal,
  Database,
  Cpu,
  Award,
  ExternalLink,
  Layers,
  CheckCircle2,
  X,
  ArrowRight,
  MonitorPlay,
  GraduationCap,
  Copy,
  Check
} from 'lucide-react';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function GirlBitmojiAvatar() {
  return (
    <svg
      viewBox="0 0 220 220"
      className="w-full h-full rounded-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pranjal Gowda Bitmoji Avatar"
    >
      <defs>
        <linearGradient id="bitmojiBg" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#CCFBF1" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
        <linearGradient id="blazerGrad" x1="50" y1="145" x2="170" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Soft Pastel Circular Backdrop */}
      <circle cx="110" cy="110" r="110" fill="url(#bitmojiBg)" />
      <circle cx="42" cy="54" r="14" fill="#BAE6FD" opacity="0.65" />
      <circle cx="182" cy="72" r="10" fill="#99F6E4" opacity="0.7" />

      {/* Back Hair Layer */}
      <path
        d="M54 96C54 55 78 34 110 34C142 34 166 55 166 96V166C166 177 156 184 146 182L134 176H86L74 182C64 184 54 177 54 166V96Z"
        fill="#1F1614"
      />
      <path
        d="M60 112C54 134 55 158 63 175C68 164 70 146 70 128L60 112Z"
        fill="#2C1E1B"
      />
      <path
        d="M160 112C166 134 165 158 157 175C152 164 150 146 150 128L160 112Z"
        fill="#2C1E1B"
      />

      {/* Neck & Collar Shadow */}
      <rect x="97" y="128" width="26" height="32" rx="11" fill="#E2A884" />
      <path d="M97 132C102 138 118 138 123 132V143C116 147 104 147 97 143V132Z" fill="#CE916D" />

      {/* Smart Formal Blazer & Crisp White Shirt */}
      <path
        d="M44 216C48 176 72 156 110 156C148 156 172 176 176 216H44Z"
        fill="url(#blazerGrad)"
      />
      {/* White Shirt Front */}
      <path d="M88 157L110 212L132 157H88Z" fill="#FFFFFF" />
      {/* Shirt Collars */}
      <path d="M95 154L110 173L92 178L86 160L95 154Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
      <path d="M125 154L110 173L128 178L134 160L125 154Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
      {/* Tie */}
      <path d="M105 170H115L113 179H107L105 170Z" fill="#2563EB" />
      <path d="M107 179H113L116 208L110 215L104 208L107 179Z" fill="#1D4ED8" />
      {/* Blazer Lapels */}
      <path d="M86 158L103 216H85L72 174L86 158Z" fill="#334155" />
      <path d="M134 158L117 216H135L148 174L134 158Z" fill="#334155" />

      {/* Ears & Tiny Stud Earrings */}
      <circle cx="71" cy="102" r="8" fill="#E8B28E" />
      <circle cx="149" cy="102" r="8" fill="#E8B28E" />
      <circle cx="71" cy="106" r="2.2" fill="#FBBF24" />
      <circle cx="149" cy="106" r="2.2" fill="#FBBF24" />

      {/* Face Shape */}
      <path
        d="M72 88C72 64 89 48 110 48C131 48 148 64 148 88V101C148 124 131 140 110 140C89 140 72 124 72 101V88Z"
        fill="#F1BE9B"
      />

      {/* Soft Cheek Blush */}
      <ellipse cx="86" cy="109" rx="7.5" ry="4.5" fill="#F472B6" opacity="0.28" />
      <ellipse cx="134" cy="109" rx="7.5" ry="4.5" fill="#F472B6" opacity="0.28" />

      {/* Eyebrows */}
      <path d="M84 85C89 81.5 96 81.5 101 84" stroke="#231715" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M119 84C124 81.5 131 81.5 136 85" stroke="#231715" strokeWidth="2.8" strokeLinecap="round" />

      {/* Expressive Bitmoji Eyes */}
      <ellipse cx="93" cy="95" rx="6.5" ry="7" fill="#FFFFFF" />
      <ellipse cx="127" cy="95" rx="6.5" ry="7" fill="#FFFFFF" />
      <circle cx="93.5" cy="95.5" r="4.3" fill="#2A1B18" />
      <circle cx="127.5" cy="95.5" r="4.3" fill="#2A1B18" />
      <circle cx="95" cy="93.8" r="1.6" fill="#FFFFFF" />
      <circle cx="129" cy="93.8" r="1.6" fill="#FFFFFF" />
      {/* Upper Eyelash Line */}
      <path d="M85.5 93C88 88.5 98 88.5 100.5 93" stroke="#1F1614" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M119.5 93C122 88.5 132 88.5 134.5 93" stroke="#1F1614" strokeWidth="2.2" strokeLinecap="round" />

      {/* Cute Nose */}
      <path d="M110 97V106C110 107.5 108 108.5 106.5 108" stroke="#C98A63" strokeWidth="2.2" strokeLinecap="round" />

      {/* Warm Bitmoji Smile */}
      <path
        d="M99 116C103 122 117 122 121 116"
        stroke="#9A3412"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="#FFFFFF"
      />
      <path d="M99 116C104 118.5 116 118.5 121 116" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />

      {/* Front Hair Parting & Side Waves */}
      <path
        d="M110 43C92 43 72 56 68 86C74 74 88 64 107 58C109 53 110 47 110 43Z"
        fill="#1F1614"
      />
      <path
        d="M110 43C128 43 148 56 152 86C146 74 132 64 113 58C111 53 110 47 110 43Z"
        fill="#1F1614"
      />
      {/* Hair Shine Highlight */}
      <path d="M83 62C90 54 99 50 106 49" stroke="#473531" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M137 62C130 54 121 50 114 49" stroke="#473531" strokeWidth="2.5" strokeLinecap="round" />

      {/* Cute Floating Sparkle */}
      <path
        d="M174 44L176.5 51.5L184 54L176.5 56.5L174 64L171.5 56.5L164 54L171.5 51.5L174 44Z"
        fill="#3B82F6"
      />
    </svg>
  );
}

const ROLES = [
  'B.E. CSE (Data Science) Undergraduate',
  'm-Yukti 2026 National Runner-Up',
  'Smart India Hackathon 2026 Finalist',
  'Python, Java & React Builder'
];

const PROJECTS = [
  {
    id: 'nirmaan',
    title: 'NIRMAAN — AI Micro-Business Copilot',
    category: 'Hackathon',
    badge: 'm-Yukti 2026 Runner-Up',
    summary:
      'Hyperlocal micro-commerce platform and AI business copilot empowering homemakers, rural women, and girl students to launch and manage micro-enterprises.',
    stack: ['React', 'Python', 'AI Copilot', 'UI/UX'],
    highlights: [
      'Selected among 62 finalist teams nationwide with Team Trishvika.',
      'Led end-to-end local prototype validation, bilingual user flow design, and live pitch demo.',
      'Simplified product cataloging, smart pricing, and customer outreach for first-time sellers.'
    ],
    color: 'from-blue-600 to-teal-500'
  },
  {
    id: 'drishti',
    title: 'DRISHTI — NGO & Institute Monitoring System',
    category: 'Hackathon',
    badge: 'SIH 2026 Qualifier (PS 26095)',
    summary:
      'Centralized real-time monitoring dashboard paired with a mobile inspection workflow and anomaly alerts for the Ministry of Social Justice & Empowerment.',
    stack: ['React', 'Java / REST API', 'Dashboard', 'Analytics'],
    highlights: [
      'Advanced through the institutional round of Smart India Hackathon 2026.',
      'Unified field inspection submissions with centralized compliance dashboards.',
      'Authored structured demo guides and live judge walkthroughs.'
    ],
    color: 'from-indigo-600 to-blue-500'
  },
  {
    id: 'voice-ai',
    title: 'Vocal Neuro-Health Screening Assistant',
    category: 'AI & Vision',
    badge: 'AI in Healthcare MVP',
    summary:
      'Extracts acoustic features from short voice recordings to track vocal tremors and frequency shifts over time, paired with a patient portal and neuro guidance chatbot.',
    stack: ['Python', 'Acoustic Processing', 'HTML5/CSS3', 'Chatbot'],
    highlights: [
      'Analyzes pitch stability, jitter, and frequency variations from recorded audio samples.',
      'Features longitudinal trend tracking so users can monitor changes across sessions.',
      'Includes an interactive guidance assistant built with simple, accessible language.'
    ],
    color: 'from-teal-600 to-emerald-500'
  },
  {
    id: 'skincare',
    title: 'Multimodal AI Skincare & Routine Advisor',
    category: 'AI & Vision',
    badge: 'Full-Stack AI App',
    summary:
      'Interactive web application combining image and symptom inputs with a FastAPI backend and Gemini API integration to generate tailored daily skincare routines.',
    stack: ['React', 'FastAPI', 'Gemini API', 'Tailwind CSS'],
    highlights: [
      'Combines visual skin analysis with user lifestyle preferences.',
      'Clean, step-by-step morning and evening routine builder.',
      'Built with a responsive light-mode interface for mobile and desktop.'
    ],
    color: 'from-sky-600 to-cyan-500'
  },
  {
    id: 'drobedex',
    title: 'DrobeDex — Virtual Wardrobe & Outfit Stylist',
    category: 'AI & Vision',
    badge: 'Computer Vision Project',
    summary:
      'Smart digital wardrobe featuring automatic background removal, computer-vision clothing auto-tagging, and a conversational outfit recommendation assistant.',
    stack: ['Python', 'Computer Vision', 'React', 'Auto-Tagging'],
    highlights: [
      'Automatically removes photo backgrounds and classifies garment type and color.',
      'Suggests occasion-ready outfit combinations from items already in the user’s closet.',
      'Interactive stylist chat interface for quick daily wardrobe picks.'
    ],
    color: 'from-violet-600 to-indigo-500'
  },
  {
    id: 'smartshare',
    title: 'SmartShare — AI Vision Inventory Tagger',
    category: 'Hackathon',
    badge: 'Rapid Prototype',
    summary:
      'Web application pairing a crisp HTML/Tailwind frontend with FastAPI and vision intelligence to identify, categorize, and log shared community resources from photos.',
    stack: ['HTML5', 'Tailwind CSS', 'FastAPI', 'Vision API'],
    highlights: [
      'Snap-and-tag workflow reduces manual inventory entry to a single click.',
      'Clean card-based catalog with instant category filtering.',
      'Designed and tested as a rapid hackathon MVP.'
    ],
    color: 'from-blue-600 to-indigo-500'
  },
  {
    id: 'mulegraph',
    title: 'MuleGraph — Payment Fraud Scenario Simulator',
    category: 'Core & Java',
    badge: 'SIH 2026 FinTech Concept',
    summary:
      'Graph-temporal intelligence concept and interactive workflow designed to detect coordinated mule-account networks across instant digital payment channels.',
    stack: ['Java', 'Graph Logic', 'DBMS', 'FinTech'],
    highlights: [
      'Models rapid multi-hop fund transfers across linked accounts.',
      'Visualizes suspicious transaction bursts and velocity anomalies.',
      'Structured as a clear educational and hackathon system architecture.'
    ],
    color: 'from-amber-600 to-orange-500'
  },
  {
    id: 'canteen-suite',
    title: 'Canteen Pre-Order & South Spice Billing Suite',
    category: 'Core & Java',
    badge: 'Academic Core Projects',
    summary:
      'Structured Python and Java management applications automating campus canteen pre-orders, restaurant billing, menu inventory, and DBMS record handling.',
    stack: ['Python', 'Java', 'C', 'DBMS'],
    highlights: [
      'Eliminates peak-hour queue delays with token-based pre-ordering.',
      'Applies object-oriented Java principles and relational DBMS schema design.',
      'Built and demonstrated for core engineering coursework.'
    ],
    color: 'from-emerald-600 to-teal-500'
  }
];

const ARCHITECTURE_LAYERS = {
  frontend: {
    title: 'Frontend Layer — React, HTML5 & CSS3',
    subtitle: 'Component-driven UI, responsive layouts, and interactive state',
    technologies: ['React 19', 'HTML5 Semantic Markup', 'Tailwind CSS', 'JavaScript (ES6+)', 'SVG Animations'],
    description:
      'Builds fast, accessible, light-themed interfaces with real-time state updates, modal inspectors, and smooth micro-interactions tailored for live hackathon demos.',
    codeSnippet: `// React State & Interactive Filter Component
const [activeFilter, setActiveFilter] = useState('All');
const visibleProjects = projects.filter(
  p => activeFilter === 'All' || p.category === activeFilter
);`
  },
  backend: {
    title: 'Application Logic — Java, Python & C',
    subtitle: 'Object-oriented architecture, APIs, and algorithmic problem solving',
    technologies: ['Java (OOP & Collections)', 'Python 3', 'FastAPI / Flask', 'C Programming', 'RESTful Endpoints'],
    description:
      'Powers backend services, acoustic/vision processing pipelines, and structured academic applications using clean object-oriented Java and Python modules.',
    codeSnippet: `// Java Service Layer Example — Project Portfolio Controller
public class PortfolioService {
    public List<Project> getFeaturedWork(String domain) {
        return repository.findByDomainOrderByImpactDesc(domain);
    }
}`
  },
  data: {
    title: 'Data & Tooling — DBMS, Analytics & Git',
    subtitle: 'Relational schemas, exploratory analysis, and version control',
    technologies: ['DBMS & SQL Basics', 'Jupyter Notebook', 'Google Colab', 'Microsoft Excel', 'Git & GitHub'],
    description:
      'Structures application records cleanly, supports exploratory data science coursework, and maintains collaborative workflows via Git and VS Code.',
    codeSnippet: `-- Relational DBMS Schema for Student Project Showcase
SELECT project_title, tech_stack, achievement_badge
FROM portfolio_projects
WHERE status = 'VERIFIED' ORDER BY year DESC;`
  }
};

function ProjectIllustration({ id, gradient }) {
  return (
    <div className={`relative h-36 w-full rounded-xl bg-gradient-to-br ${gradient} p-4 overflow-hidden flex items-center justify-between text-white shadow-inner`}>
      <div className="z-10 space-y-1.5">
        <span className="inline-block text-[10px] font-mono uppercase tracking-wider bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
          {id.toUpperCase()} MODULE
        </span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
          <span className="text-xs font-medium text-white/90">Interactive Prototype</span>
        </div>
      </div>

      <svg className="w-28 h-28 opacity-90 shrink-0" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="46" stroke="white" strokeOpacity="0.22" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="60" cy="60" r="30" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
        <rect x="38" y="42" width="44" height="36" rx="8" fill="white" fillOpacity="0.18" stroke="white" strokeWidth="1.8" />
        <circle cx="48" cy="52" r="2.5" fill="white" />
        <circle cx="56" cy="52" r="2.5" fill="white" />
        <path d="M46 65L55 58L63 64L74 54" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeLayer, setActiveLayer] = useState('frontend');
  const [selectedProject, setSelectedProject] = useState(null);
  const [demoMode, setDemoMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const resetCardTilt = () => setTilt({ x: 0, y: 0 });

  const copyPortfolioUrl = () => {
    navigator.clipboard?.writeText('https://pranjal-portfolioo.netlify.app');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Ambient Light Background Mesh */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-blue-100/80 blur-3xl" />
        <div className="absolute top-1/3 -left-24 w-96 h-96 rounded-full bg-teal-100/70 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-indigo-100/70 blur-3xl" />
      </div>

      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-slate-900">
            <span className="h-3 w-3 rounded-full bg-gradient-to-tr from-blue-600 to-teal-500 ring-4 ring-blue-100" />
            <span>
              Pranjal<span className="text-blue-600">.dev</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition">About</a>
            <a href="#architecture" className="hover:text-blue-600 transition">Tech Stack</a>
            <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
            <a href="#milestones" className="hover:text-blue-600 transition">Milestones</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDemoMode(!demoMode)}
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full border transition cursor-pointer ${
                demoMode
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
              title="Toggle College Project Viva / Demo Highlights"
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>{demoMode ? 'Viva Demo Mode: ON' : 'Demo Mode'}</span>
            </button>

            <a
              href="https://github.com/pranjalgowda"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* College Viva Banner when Demo Mode is active */}
      {demoMode && (
        <div className="bg-blue-600 text-white text-xs font-medium py-2.5 px-4 text-center">
          🎓 <strong>College Project Presentation Mode Active:</strong> Built with React, Java-inspired modular architecture, HTML5, Tailwind CSS, and interactive state hooks.
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="max-w-6xl mx-auto px-5 pt-14 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-semibold text-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>SJB Institute of Technology • Bengaluru, India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.14]">
              Hi, I’m{' '}
              <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                Pranjal Gowda
              </span>
              .
              <span className="block text-xl sm:text-2xl font-bold text-slate-700 mt-3 h-8">
                {displayText}
                <span className="inline-block w-0.5 h-6 bg-blue-600 ml-1 animate-pulse align-middle" />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Computer Science &amp; Engineering (Data Science) student passionate about turning hackathon ideas into working prototypes using{' '}
              <strong className="text-slate-800">React, Python, Java, C, HTML5, and DBMS</strong>—backed by clear storytelling and live product demos.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-blue-600/20 transition"
              >
                <span>Explore 8 Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-sm px-6 py-3.5 rounded-xl shadow-xs transition"
              >
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Inspect Full Tech Stack</span>
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-xs">
                <div className="text-lg font-extrabold text-blue-600">Runner-Up</div>
                <div className="text-xs text-slate-500 font-medium">m-Yukti 2026 National</div>
              </div>
              <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-xs">
                <div className="text-lg font-extrabold text-teal-600">8+ Builds</div>
                <div className="text-xs text-slate-500 font-medium">AI, Web &amp; Core Apps</div>
              </div>
              <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 shadow-xs">
                <div className="text-lg font-extrabold text-slate-900">7.95 CGPA</div>
                <div className="text-xs text-slate-500 font-medium">B.E. CSE (Data Science)</div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Tilt Profile Card with Girl Bitmoji */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={resetCardTilt}
              style={{
                transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                transition: 'transform 0.18s ease-out'
              }}
              className="relative w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-7 shadow-xl shadow-slate-200/70 text-center"
            >
              {/* Floating Achievement Badges */}
              <div className="absolute -top-4 -left-3 bg-white border border-amber-200 shadow-md rounded-2xl px-3.5 py-2 flex items-center gap-2 z-10">
                <span className="text-lg">🏆</span>
                <div className="text-left">
                  <div className="text-xs font-extrabold text-slate-900">m-Yukti 2026</div>
                  <div className="text-[11px] text-slate-500">National Runner-Up</div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-3 bg-white border border-blue-200 shadow-md rounded-2xl px-3.5 py-2 flex items-center gap-2 z-10">
                <span className="text-lg">🚀</span>
                <div className="text-left">
                  <div className="text-xs font-extrabold text-slate-900">SIH 2026</div>
                  <div className="text-[11px] text-slate-500">Internal Round Finalist</div>
                </div>
              </div>

              {/* Circular Bitmoji Avatar Frame */}
              <div className="w-40 h-40 mx-auto rounded-full p-1.5 bg-gradient-to-tr from-blue-600 via-teal-500 to-indigo-500 shadow-md mb-5">
                <GirlBitmojiAvatar />
              </div>

              <h2 className="text-xl font-extrabold text-slate-900">Pranjal Gowda</h2>
              <p className="text-xs font-semibold text-blue-600 mt-0.5">
                B.E. CSE (Data Science) ’28 • SJBIT
              </p>
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                Hover over this card to preview 3D perspective motion. Focused on clean UI, Python/Java fundamentals, and live demos.
              </p>

              <div className="flex flex-wrap justify-center gap-1.5 mt-5">
                {['React', 'Java', 'Python', 'C', 'HTML5', 'DBMS'].map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Full-Stack Architecture Explorer */}
      <section id="architecture" className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-5">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-wider font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Interactive Tech Stack Explorer
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Full-Stack &amp; Core Engineering Architecture
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Click each layer below to inspect how React, HTML5/CSS3, Java, Python, C, and DBMS work together across my projects.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {[
                {
                  key: 'frontend',
                  label: '01. Frontend Layer',
                  sub: 'React, HTML5, CSS3, JavaScript',
                  icon: Code2
                },
                {
                  key: 'backend',
                  label: '02. Core & Backend Layer',
                  sub: 'Java, Python, C, FastAPI / Flask',
                  icon: Terminal
                },
                {
                  key: 'data',
                  label: '03. Data & Developer Tools',
                  sub: 'DBMS, Jupyter, Colab, Excel, Git',
                  icon: Database
                }
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = activeLayer === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveLayer(item.key)}
                    className={`w-full text-left p-4 rounded-2xl border transition flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20'
                        : 'bg-slate-50 hover:bg-white text-slate-800 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`p-2.5 rounded-xl ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-white text-blue-600 border border-slate-200'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm">{item.label}</div>
                        <div className={`text-xs ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                          {item.sub}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <h3 className="text-xl font-extrabold text-slate-900">
                  {ARCHITECTURE_LAYERS[activeLayer].title}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <Cpu className="w-3.5 h-3.5" /> Active Layer
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {ARCHITECTURE_LAYERS[activeLayer].description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {ARCHITECTURE_LAYERS[activeLayer].technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-bold bg-white text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 font-mono text-xs overflow-x-auto">
                <div className="flex items-center gap-1.5 mb-2.5 pb-2 border-b border-slate-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-[11px] text-slate-400">architecture-preview</span>
                </div>
                <pre className="leading-relaxed text-sky-300">
                  {ARCHITECTURE_LAYERS[activeLayer].codeSnippet}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section id="projects" className="max-w-6xl mx-auto px-5 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
              Featured Portfolio Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Projects &amp; Hackathon Prototypes
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              Filter by domain or click any project card to inspect full technical highlights.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Hackathon', 'AI & Vision', 'Core & Java'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  activeFilter === tab
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group bg-white border border-slate-200 hover:border-blue-300 rounded-3xl p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <ProjectIllustration id={project.id} gradient={project.color} />

                <div className="flex items-center justify-between gap-2 mt-5 mb-2">
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                    {project.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 group-hover:text-blue-600 flex items-center gap-1 transition">
                    Inspect Case Study <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{project.summary}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-100">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About, Education & Milestones */}
      <section id="about" className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
              <GraduationCap className="w-5 h-5" />
              <span>Academic Background</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Education &amp; Credentials</h2>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center text-xs font-bold mb-1">
                  <span className="text-blue-600">2024 – 2028</span>
                  <span className="bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full">CGPA: 7.95 / 10</span>
                </div>
                <h3 className="font-bold text-slate-900">
                  B.E. in Computer Science &amp; Engineering (Data Science)
                </h3>
                <p className="text-xs text-slate-600 mt-1">SJB Institute of Technology, Bengaluru</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center text-xs font-bold mb-1">
                  <span className="text-slate-500">Class XII / PUC</span>
                  <span className="bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">91.5%</span>
                </div>
                <h3 className="font-bold text-slate-900">Pre-University Education (Science)</h3>
                <p className="text-xs text-slate-600 mt-1">Surana College, Bengaluru</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-center text-xs font-bold mb-1">
                  <span className="text-slate-500">Class X</span>
                  <span className="bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">85.0%</span>
                </div>
                <h3 className="font-bold text-slate-900">Secondary School Education</h3>
                <p className="text-xs text-slate-600 mt-1">VSS International Public School, Bengaluru</p>
              </div>
            </div>
          </div>

          <div id="milestones" className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2 text-teal-600 font-bold text-sm">
              <Award className="w-5 h-5" />
              <span>Hackathons &amp; Experience</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">Key Milestones</h2>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-teal-50 border border-blue-200">
                <span className="text-xs font-extrabold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
                  🥈 National Runner-Up • Oct 2026
                </span>
                <h3 className="font-bold text-slate-900 mt-2">
                  m-Yukti 2026 — National Women Student Innovation Challenge
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Selected among 62 finalist teams nationwide with Team Trishvika for NIRMAAN, an AI micro-business copilot and hyperlocal commerce platform.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
                  🏅 Internal Finalist • Aug 2026
                </span>
                <h3 className="font-bold text-slate-900 mt-2">
                  Smart India Hackathon 2026 (DRISHTI &amp; MuleGraph)
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Built and demonstrated real-time NGO/institute monitoring workflows (PS 26095) and designed the MuleGraph FinTech fraud scenario simulator.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-slate-700 bg-slate-200 px-2.5 py-0.5 rounded-full">
                  💼 Internship &amp; Simulations • 2026
                </span>
                <h3 className="font-bold text-slate-900 mt-2">
                  Python &amp; Flask AI Chatbot Intern + Forage Data Analytics Simulation
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Developed conversational chatbot modules, API integrations, and GenAI-assisted exploratory data analytics reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact CTA */}
      <footer className="max-w-6xl mx-auto px-5 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-teal-600 p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-2xl font-extrabold">Pranjal Gowda — Portfolio Project</h2>
            <p className="text-sm text-blue-100 mt-1.5 max-w-xl">
              Crafted with React, HTML5, Tailwind CSS, and interactive JavaScript components for academic &amp; hackathon showcases.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/pranjalgowda"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold text-xs px-5 py-3 rounded-xl hover:bg-blue-50 transition"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>github.com/pranjalgowda</span>
            </a>

            <button
              onClick={copyPortfolioUrl}
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/30 font-bold text-xs px-5 py-3 rounded-xl transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Portfolio Link Copied!' : 'Copy Live Link'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {selectedProject.badge}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{selectedProject.summary}</p>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">
                Key Implementation Highlights
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-bold bg-slate-100 text-slate-800 px-3 py-1 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <a
                href="https://github.com/pranjalgowda"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl transition"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}