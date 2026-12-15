import React, { useState, useEffect } from 'react';
import {
  Code2,
  Terminal,
  Database,
  Award,
  ExternalLink,
  Layers,
  CheckCircle2,
  X,
  ArrowUpRight,
  GraduationCap,
  Copy,
  Check,
  FolderGit2,
  MapPin,
  Briefcase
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
      aria-label="Pranjal Gowda Avatar"
    >
      <defs>
        <linearGradient id="avatarBg" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF6FF" />
          <stop offset="55%" stopColor="#F0FDFA" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="blazerGrad" x1="50" y1="145" x2="170" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Soft Circular Backdrop */}
      <circle cx="110" cy="110" r="110" fill="url(#avatarBg)" />
      <circle cx="42" cy="54" r="14" fill="#DBEAFE" opacity="0.75" />
      <circle cx="182" cy="72" r="10" fill="#CCFBF1" opacity="0.8" />

      {/* Back Hair */}
      <path
        d="M54 96C54 55 78 34 110 34C142 34 166 55 166 96V166C166 177 156 184 146 182L134 176H86L74 182C64 184 54 177 54 166V96Z"
        fill="#1F1614"
      />
      <path d="M60 112C54 134 55 158 63 175C68 164 70 146 70 128L60 112Z" fill="#2C1E1B" />
      <path d="M160 112C166 134 165 158 157 175C152 164 150 146 150 128L160 112Z" fill="#2C1E1B" />

      {/* Neck */}
      <rect x="97" y="128" width="26" height="32" rx="11" fill="#E2A884" />
      <path d="M97 132C102 138 118 138 123 132V143C116 147 104 147 97 143V132Z" fill="#CE916D" />

      {/* Formal Blazer & Crisp White Shirt */}
      <path d="M44 216C48 176 72 156 110 156C148 156 172 176 176 216H44Z" fill="url(#blazerGrad)" />
      <path d="M88 157L110 212L132 157H88Z" fill="#FFFFFF" />
      <path d="M95 154L110 173L92 178L86 160L95 154Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
      <path d="M125 154L110 173L128 178L134 160L125 154Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
      <path d="M105 170H115L113 179H107L105 170Z" fill="#2563EB" />
      <path d="M107 179H113L116 208L110 215L104 208L107 179Z" fill="#1D4ED8" />
      <path d="M86 158L103 216H85L72 174L86 158Z" fill="#334155" />
      <path d="M134 158L117 216H135L148 174L134 158Z" fill="#334155" />

      {/* Ears & Studs */}
      <circle cx="71" cy="102" r="8" fill="#E8B28E" />
      <circle cx="149" cy="102" r="8" fill="#E8B28E" />
      <circle cx="71" cy="106" r="2.2" fill="#FBBF24" />
      <circle cx="149" cy="106" r="2.2" fill="#FBBF24" />

      {/* Face */}
      <path
        d="M72 88C72 64 89 48 110 48C131 48 148 64 148 88V101C148 124 131 140 110 140C89 140 72 124 72 101V88Z"
        fill="#F1BE9B"
      />
      <ellipse cx="86" cy="109" rx="7.5" ry="4.5" fill="#F472B6" opacity="0.24" />
      <ellipse cx="134" cy="109" rx="7.5" ry="4.5" fill="#F472B6" opacity="0.24" />

      {/* Eyebrows & Expressive Eyes */}
      <path d="M84 85C89 81.5 96 81.5 101 84" stroke="#231715" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M119 84C124 81.5 131 81.5 136 85" stroke="#231715" strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="93" cy="95" rx="6.5" ry="7" fill="#FFFFFF" />
      <ellipse cx="127" cy="95" rx="6.5" ry="7" fill="#FFFFFF" />
      <circle cx="93.5" cy="95.5" r="4.3" fill="#2A1B18" />
      <circle cx="127.5" cy="95.5" r="4.3" fill="#2A1B18" />
      <circle cx="95" cy="93.8" r="1.6" fill="#FFFFFF" />
      <circle cx="129" cy="93.8" r="1.6" fill="#FFFFFF" />
      <path d="M85.5 93C88 88.5 98 88.5 100.5 93" stroke="#1F1614" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M119.5 93C122 88.5 132 88.5 134.5 93" stroke="#1F1614" strokeWidth="2.2" strokeLinecap="round" />

      {/* Nose & Smile */}
      <path d="M110 97V106C110 107.5 108 108.5 106.5 108" stroke="#C98A63" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M99 116C103 122 117 122 121 116"
        stroke="#9A3412"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="#FFFFFF"
      />
      <path d="M99 116C104 118.5 116 118.5 121 116" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />

      {/* Front Hair Waves */}
      <path d="M110 43C92 43 72 56 68 86C74 74 88 64 107 58C109 53 110 47 110 43Z" fill="#1F1614" />
      <path d="M110 43C128 43 148 56 152 86C146 74 132 64 113 58C111 53 110 47 110 43Z" fill="#1F1614" />
      <path d="M83 62C90 54 99 50 106 49" stroke="#473531" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M137 62C130 54 121 50 114 49" stroke="#473531" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const HEADLINES = [
  'B.E. CSE (Data Science) Undergraduate',
  'm-Yukti 2026 National Runner-Up',
  'Smart India Hackathon 2026 Finalist',
  'Python, Java & React Developer'
];

const PROJECTS = [
  {
    id: 'nirmaan',
    title: 'NIRMAAN — AI Micro-Business Copilot',
    category: 'Hackathon',
    badge: 'm-Yukti 2026 National Runner-Up',
    year: '2026',
    summary:
      'Hyperlocal micro-commerce platform and AI business copilot empowering homemakers, rural women, and girl students to launch and manage micro-enterprises.',
    stack: ['React', 'Python', 'AI Copilot', 'UI/UX'],
    highlights: [
      'Selected among 62 finalist teams nationwide with Team Trishvika.',
      'Led end-to-end local prototype validation, bilingual user flow design, and product walkthrough.',
      'Simplified product cataloging, smart pricing, and customer outreach for first-time sellers.'
    ],
    accent: 'bg-blue-600'
  },
  {
    id: 'drishti',
    title: 'DRISHTI — NGO & Institute Monitoring System',
    category: 'Hackathon',
    badge: 'SIH 2026 Finalist (PS 26095)',
    year: '2026',
    summary:
      'Centralized real-time monitoring dashboard paired with a mobile inspection workflow and anomaly alerts for the Ministry of Social Justice & Empowerment.',
    stack: ['React', 'Java / REST API', 'Dashboard', 'Analytics'],
    highlights: [
      'Advanced through the institutional round of Smart India Hackathon 2026.',
      'Unified field inspection submissions with centralized compliance dashboards.',
      'Authored structured technical documentation and system walkthroughs.'
    ],
    accent: 'bg-indigo-600'
  },
  {
    id: 'voice-ai',
    title: 'Vocal Neuro-Health Screening Assistant',
    category: 'AI & Vision',
    badge: 'AI in Healthcare',
    year: '2026',
    summary:
      'Extracts acoustic features from short voice recordings to track vocal tremors and frequency shifts over time, paired with a patient portal and neuro guidance chatbot.',
    stack: ['Python', 'Acoustic Processing', 'HTML5/CSS3', 'Chatbot'],
    highlights: [
      'Analyzes pitch stability, jitter, and frequency variations from recorded audio samples.',
      'Features longitudinal trend tracking so users can monitor changes across sessions.',
      'Includes an interactive guidance assistant built with clear, accessible language.'
    ],
    accent: 'bg-teal-600'
  },
  {
    id: 'skincare',
    title: 'Multimodal AI Skincare & Routine Advisor',
    category: 'AI & Vision',
    badge: 'Full-Stack AI App',
    year: '2026',
    summary:
      'Interactive web application combining image and symptom inputs with a FastAPI backend and Gemini API integration to generate tailored daily skincare routines.',
    stack: ['React', 'FastAPI', 'Gemini API', 'Tailwind CSS'],
    highlights: [
      'Combines visual skin analysis with user lifestyle preferences.',
      'Clean, step-by-step morning and evening routine builder.',
      'Built with a responsive light-mode interface for mobile and desktop.'
    ],
    accent: 'bg-sky-600'
  },
  {
    id: 'drobedex',
    title: 'DrobeDex — Virtual Wardrobe & Outfit Stylist',
    category: 'AI & Vision',
    badge: 'Computer Vision',
    year: '2025',
    summary:
      'Smart digital wardrobe featuring automatic background removal, computer-vision clothing auto-tagging, and a conversational outfit recommendation assistant.',
    stack: ['Python', 'Computer Vision', 'React', 'Auto-Tagging'],
    highlights: [
      'Automatically removes photo backgrounds and classifies garment type and color.',
      'Suggests occasion-ready outfit combinations from items already in the user’s closet.',
      'Interactive stylist chat interface for quick daily wardrobe picks.'
    ],
    accent: 'bg-violet-600'
  },
  {
    id: 'smartshare',
    title: 'SmartShare — AI Vision Inventory Tagger',
    category: 'Hackathon',
    badge: 'Vision Web App',
    year: '2026',
    summary:
      'Web application pairing a crisp HTML/Tailwind frontend with FastAPI and vision intelligence to identify, categorize, and log shared community resources from photos.',
    stack: ['HTML5', 'Tailwind CSS', 'FastAPI', 'Vision API'],
    highlights: [
      'Snap-and-tag workflow reduces manual inventory entry to a single click.',
      'Clean card-based catalog with instant category filtering.',
      'Designed and validated for rapid resource sharing.'
    ],
    accent: 'bg-cyan-600'
  },
  {
    id: 'mulegraph',
    title: 'MuleGraph — Payment Fraud Scenario Simulator',
    category: 'Core & Java',
    badge: 'SIH 2026 FinTech Concept',
    year: '2026',
    summary:
      'Graph-temporal intelligence concept and interactive workflow designed to detect coordinated mule-account networks across instant digital payment channels.',
    stack: ['Java', 'Graph Logic', 'DBMS', 'FinTech'],
    highlights: [
      'Models rapid multi-hop fund transfers across linked accounts.',
      'Visualizes suspicious transaction bursts and velocity anomalies.',
      'Structured as a modular financial fraud detection architecture.'
    ],
    accent: 'bg-amber-600'
  },
  {
    id: 'canteen-suite',
    title: 'Canteen Pre-Order & South Spice Billing Suite',
    category: 'Core & Java',
    badge: 'Core Software Systems',
    year: '2025',
    summary:
      'Structured Python and Java management applications automating campus canteen pre-orders, restaurant billing, menu inventory, and DBMS record handling.',
    stack: ['Python', 'Java', 'C', 'DBMS'],
    highlights: [
      'Eliminates peak-hour queue delays with token-based pre-ordering.',
      'Applies object-oriented Java principles and relational DBMS schema design.',
      'Built with clean terminal and structured data workflows.'
    ],
    accent: 'bg-emerald-600'
  }
];

const STACK_LAYERS = {
  frontend: {
    title: 'Frontend & UI Engineering',
    role: 'Responsive interfaces & interactive web applications',
    skills: ['React', 'HTML5', 'CSS3 / Tailwind CSS', 'JavaScript (ES6+)', 'Responsive Design'],
    summary:
      'Focused on clean, readable, light-themed user interfaces that communicate product value clearly across desktop and mobile screens.',
    code: `// Interactive Project Filter Hook
const visibleProjects = PROJECTS.filter(
  (item) => activeTab === 'All' || item.category === activeTab
);`
  },
  backend: {
    title: 'Programming & Application Logic',
    role: 'Foundational object-oriented & API development',
    skills: ['Python', 'Java', 'C Programming', 'FastAPI / Flask', 'REST APIs'],
    summary:
      'Applies Python for AI/data applications and Flask/FastAPI backends alongside Java and C for object-oriented architecture and algorithmic problem solving.',
    code: `// Java OOP Model for Project Records
public class ProjectRecord {
    private String title;
    private String domain;
    public String getSummary() { return title + " [" + domain + "]"; }
}`
  },
  data: {
    title: 'Database, Analytics & Workflow Tools',
    role: 'Structured data handling, notebooks & version control',
    skills: ['DBMS Fundamentals', 'Jupyter Notebook', 'Google Colab', 'Microsoft Excel', 'Git & GitHub', 'VS Code'],
    summary:
      'Combines relational database fundamentals with exploratory data science notebooks and collaborative GitHub repositories.',
    code: `-- DBMS Query: Verified Portfolio Projects
SELECT title, category, badge
FROM portfolio_projects
WHERE verified = TRUE;`
  }
};

export default function App() {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [selectedLayer, setSelectedLayer] = useState('frontend');
  const [modalProject, setModalProject] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const current = HEADLINES[headlineIndex];
    const delay = deleting ? 30 : 60;

    const timer = setTimeout(() => {
      if (!deleting && typedText.length < current.length) {
        setTypedText(current.slice(0, typedText.length + 1));
      } else if (!deleting && typedText.length === current.length) {
        setTimeout(() => setDeleting(true), 1700);
      } else if (deleting && typedText.length > 0) {
        setTypedText(current.slice(0, typedText.length - 1));
      } else if (deleting && typedText.length === 0) {
        setDeleting(false);
        setHeadlineIndex((prev) => (prev + 1) % HEADLINES.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typedText, deleting, headlineIndex]);

  const displayedProjects =
    activeTab === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText('https://pranjal-portfolioo.netlify.app');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Subtle Top Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-sky-500 to-teal-500" />

      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-slate-900">
            <span className="h-8 w-8 rounded-xl bg-slate-900 text-white flex items-center justify-center text-xs font-black tracking-wider">
              PG
            </span>
            <span>
              Pranjal<span className="text-blue-600">.dev</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
            <a href="#skills" className="hover:text-blue-600 transition">Tech Stack</a>
            <a href="#journey" className="hover:text-blue-600 transition">Experience</a>
            <a href="#education" className="hover:text-blue-600 transition">Education</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/pranjalgowda"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold bg-slate-900 hover:bg-blue-600 text-white px-4 py-2.5 rounded-full transition shadow-2xs"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Executive Bento Hero Section */}
      <main id="top" className="max-w-6xl mx-auto px-5 pt-12 pb-16">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Bio Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-xs flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs font-semibold text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span>Bengaluru, Karnataka • B.E. CSE (Data Science)</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Pranjal Gowda
                <span className="block text-lg sm:text-xl font-bold text-blue-600 mt-3 h-7">
                  {typedText}
                  <span className="inline-block w-0.5 h-5 bg-blue-600 ml-1 animate-pulse align-middle" />
                </span>
              </h1>

              <p className="text-base text-slate-600 leading-relaxed">
                Computer Science &amp; Engineering (Data Science) undergraduate building practical web and AI applications with{' '}
                <strong className="text-slate-900">Python, Java, C, React, HTML5, and DBMS</strong>—combining clean user interfaces with structured problem solving.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-xs transition"
                >
                  <span>View Selected Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/pranjalgowda"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200/80 text-slate-800 font-bold text-sm px-6 py-3.5 rounded-xl transition"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>github.com/pranjalgowda</span>
                </a>
              </div>

              {/* Key Highlights Strip */}
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-100">
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-slate-900">Runner-Up</div>
                  <div className="text-xs text-slate-500 font-medium">m-Yukti 2026 National</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-blue-600">SIH 2026</div>
                  <div className="text-xs text-slate-500 font-medium">Internal Round Finalist</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-teal-600">7.95 CGPA</div>
                  <div className="text-xs text-slate-500 font-medium">CSE (Data Science)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Profile Card with Bitmoji Avatar */}
          <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-3xl p-8 shadow-xs flex flex-col items-center justify-center text-center relative overflow-hidden">
            {/* Clean Slate/Blue Header Accent */}
            <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900" />

            {/* Bitmoji Avatar */}
            <div className="relative z-10 mt-4 mb-5">
              <div className="w-44 h-44 rounded-full p-1.5 bg-white shadow-lg ring-4 ring-slate-100">
                <GirlBitmojiAvatar />
              </div>
              <span
                title="Available for Software & Data Science Internships"
                className="absolute bottom-2.5 right-2.5 h-4 w-4 rounded-full bg-emerald-500 ring-4 ring-white"
              />
            </div>

            <h2 className="text-xl font-extrabold text-slate-900">Pranjal Gowda</h2>
            <p className="text-xs font-bold text-blue-600 mt-1">
              B.E. CSE (Data Science) ’28 • SJBIT
            </p>
            <p className="text-xs text-slate-500 mt-2.5 max-w-xs leading-relaxed">
              Focused on full-stack web fundamentals, Python &amp; Java development, and data-driven software solutions.
            </p>

            {/* Skill Chips */}
            <div className="flex flex-wrap justify-center gap-1.5 mt-5">
              {['Python', 'Java', 'C', 'React', 'HTML5', 'DBMS', 'Git'].map((skill) => (
                <span
                  key={skill}
                  className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Projects Showcase Section */}
      <section id="projects" className="max-w-6xl mx-auto px-5 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
              <FolderGit2 className="w-4 h-4" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Featured Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Hackathon', 'AI & Vision', 'Core & Java'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  activeTab === tab
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {displayedProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setModalProject(project)}
              className="group bg-white border border-slate-200/90 hover:border-blue-400 rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${project.accent}`} />
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                      {project.badge}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">{project.year}</span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition flex items-start justify-between gap-2">
                  <span>{project.title}</span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 mt-1" />
                </h3>

                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-slate-100">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Stack Section */}
      <section id="skills" className="max-w-6xl mx-auto px-5 py-14">
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xs">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              <span>Technical Stack</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Skills &amp; Architecture Layers
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Select a layer to inspect my hands-on tools and development stack.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-3">
              {[
                { key: 'frontend', title: 'Frontend & Web UI', sub: 'React, HTML5, CSS3, Tailwind', icon: Code2 },
                { key: 'backend', title: 'Core Languages & APIs', sub: 'Python, Java, C, FastAPI / Flask', icon: Terminal },
                { key: 'data', title: 'Data, Notebooks & Git', sub: 'DBMS, Jupyter, Colab, Excel, GitHub', icon: Database }
              ].map((layer) => {
                const Icon = layer.icon;
                const active = selectedLayer === layer.key;
                return (
                  <button
                    key={layer.key}
                    onClick={() => setSelectedLayer(layer.key)}
                    className={`w-full text-left p-4 rounded-2xl border transition flex items-center gap-3.5 cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100/80 text-slate-800 border-slate-200'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl ${active ? 'bg-white/15 text-white' : 'bg-white text-blue-600 border border-slate-200'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{layer.title}</div>
                      <div className={`text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>{layer.sub}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {STACK_LAYERS[selectedLayer].title}
                </h3>
                <p className="text-xs font-semibold text-blue-600 mt-0.5">
                  {STACK_LAYERS[selectedLayer].role}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {STACK_LAYERS[selectedLayer].summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {STACK_LAYERS[selectedLayer].skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs font-bold bg-white text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <pre className="bg-slate-900 text-sky-300 text-xs font-mono p-4 rounded-xl overflow-x-auto leading-relaxed">
                {STACK_LAYERS[selectedLayer].code}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Split */}
      <section className="max-w-6xl mx-auto px-5 py-10 grid lg:grid-cols-12 gap-8">
        <div id="journey" className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Experience &amp; Honors</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Hackathons &amp; Internships</h2>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
              <div className="flex items-center justify-between text-xs font-extrabold text-amber-800 mb-1">
                <span>National Runner-Up — m-Yukti 2026</span>
                <span>Oct 2026</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Selected among 62 finalist teams nationwide with Team Trishvika for <strong>NIRMAAN</strong>, an AI micro-business copilot and hyperlocal commerce platform.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between text-xs font-extrabold text-blue-700 mb-1">
                <span>Smart India Hackathon 2026 Finalist</span>
                <span>Aug 2026</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Built and presented <strong>DRISHTI</strong> (PS 26095, Ministry of Social Justice &amp; Empowerment) and designed the <strong>MuleGraph</strong> fraud detection architecture.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between text-xs font-extrabold text-slate-800 mb-1">
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-teal-600" />
                  Python &amp; Flask AI Chatbot Internship
                </span>
                <span>Mar – May 2026</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Developed conversational chatbot workflows, API handling, UI design, and end-to-end testing; also completed the GenAI Powered Data Analytics Simulation on Forage (July 2026).
              </p>
            </div>
          </div>
        </div>

        <div id="education" className="lg:col-span-5 bg-white border border-slate-200/90 rounded-3xl p-7 shadow-xs space-y-5">
          <div className="flex items-center gap-2 text-teal-600 font-bold text-xs uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Record</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Education</h2>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-blue-600">2024 – 2028</span>
                <span className="text-teal-700">CGPA: 7.95 / 10</span>
              </div>
              <h3 className="font-bold text-sm text-slate-900">B.E. CSE (Data Science)</h3>
              <p className="text-xs text-slate-500 mt-0.5">SJB Institute of Technology, Bengaluru</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-500">Class XII / PUC</span>
                <span className="text-blue-700">91.5%</span>
              </div>
              <h3 className="font-bold text-sm text-slate-900">Pre-University (Science)</h3>
              <p className="text-xs text-slate-500 mt-0.5">Surana College, Bengaluru</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-500">Class X</span>
                <span className="text-blue-700">85.0%</span>
              </div>
              <h3 className="font-bold text-sm text-slate-900">Secondary School</h3>
              <p className="text-xs text-slate-500 mt-0.5">VSS International Public School, Bengaluru</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Professional Footer */}
      <footer className="max-w-6xl mx-auto px-5 py-12">
        <div className="bg-slate-900 text-white rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="text-base font-extrabold text-white">Pranjal Gowda</div>
            <p className="text-xs text-slate-400 mt-1">
              B.E. Computer Science &amp; Engineering (Data Science) • Bengaluru, India
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/pranjalgowda"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-3 rounded-xl transition"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>github.com/pranjalgowda</span>
            </a>

            <button
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-5 py-3 rounded-xl transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Link Copied!' : 'Copy Portfolio URL'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {modalProject && (
        <div
          onClick={() => setModalProject(null)}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  {modalProject.badge}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                  {modalProject.title}
                </h3>
              </div>
              <button
                onClick={() => setModalProject(null)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{modalProject.summary}</p>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Key Highlights
              </h4>
              <ul className="space-y-2">
                {modalProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {modalProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-bold bg-slate-100 text-slate-800 px-3 py-1 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <a
                href="https://github.com/pranjalgowda"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-900 hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl transition"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>View GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}