import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, ArrowUp,
  Check, CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Clock3, Database,
  Fingerprint, Globe2, Layers3, Lightbulb, LockKeyhole, Menu, MessageSquare, MoreHorizontal,
  Network, Play, ShieldCheck, Sparkles, TrendingUp, Users, Wallet, Workflow, X, Zap,
  ChartNoAxesCombined, MousePointer2, Send, PanelTop, Boxes, Search, Eye,
} from 'lucide-react';
import WorkflowBuilder from './components/WorkflowBuilder.jsx';
import BackgroundPaths from './components/ui/background-paths.jsx';
import ProductCardNav from './components/ProductCardNav.jsx';
import HowItWorksPage from './pages/HowItWorks.jsx';
import { Brand, Eyebrow, SectionIntro, Button, TextLink, StatusPill, IconTile, Divider } from './components/ui.jsx';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const navItems = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Pricing', href: '#pricing' },
];

const modules = [
  { id: 'crm', name: 'CRM & Customers', short: 'CRM', icon: Users, color: 'mint', desc: 'Keep every customer relationship, conversation and opportunity connected.', detail: 'Customer records, pipeline visibility, follow-up activity and relationship context come together in one workspace.' },
  { id: 'analytics', name: 'Analytics', short: 'Analytics', icon: ChartNoAxesCombined, color: 'blue', desc: 'Understand what is happening across your business.', detail: 'Bring key measures together, compare performance over time and surface the signals that deserve attention.' },
  { id: 'finance', name: 'Finance', short: 'Finance', icon: Wallet, color: 'amber', desc: 'See the financial picture without losing the operational context.', detail: 'Keep invoices, expenses, collections and business performance connected to the work behind them.' },
  { id: 'automation', name: 'Automation', short: 'Automation', icon: Workflow, color: 'violet', desc: 'Turn repeatable work into clear, connected workflows.', detail: 'Design triggers, actions and conditions, then understand how each workflow progresses.' },
  { id: 'projects', name: 'Projects & Teams', short: 'Projects', icon: Layers3, color: 'cyan', desc: 'Coordinate people, priorities and delivery in one place.', detail: 'Bring project progress, ownership, tasks and team activity into a shared operational view.' },
  { id: 'ai', name: 'AI Intelligence', short: 'AI', icon: Sparkles, color: 'green', desc: 'Add a contextual intelligence layer across your workspace.', detail: 'Explore business questions, summaries and suggested next steps using authorised connected context.' },
];

function useReveal() {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced) { node.classList.add('is-visible'); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.unobserve(node);
      }
    }, { threshold: 0.14 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);
  return ref;
}

function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useReveal();
  return <Tag ref={ref} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` }}>{children}</Tag>;
}

function LogoOrb({ small = false }) {
  return <span className={`logo-orb ${small ? 'logo-orb--small' : ''}`}><BrandMarkInline /></span>;
}

function BrandMarkInline() {
  return <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3.5 35.5 12.4v15.2L20 36.5 4.5 27.6V12.4L20 3.5Z"/><path d="m20 10 8.8 5.1v9.8L20 30l-8.8-5.1v-9.8L20 10Z"/><path d="M20 10v20M11.2 15.1 28.8 24.9M28.8 15.1 11.2 24.9"/><circle cx="20" cy="20" r="2.4"/></svg>;
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <nav className="floating-nav container-wide" aria-label="Primary navigation">
        <Brand />
        <div className="nav-links">
          <ProductCardNav />
          {navItems.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="nav-login" href="#hero">Preview demo</a>
          <Button href="#final-cta" size="sm" icon>Get started</Button>
        </div>
        <button className="mobile-menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
      </nav>
      <AnimatePresence>
        {menuOpen && <motion.div className="mobile-nav-panel" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .2 }}>
          <ProductCardNav mobile onNavigate={() => setMenuOpen(false)} />
          {navItems.map((item) => <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}
          <Button href="#final-cta" onClick={() => setMenuOpen(false)}>Get started <ArrowUpRight size={15}/></Button>
        </motion.div>}
      </AnimatePresence>
    </header>
  );
}

function DashboardChart({ compact = false }) {
  const [period, setPeriod] = useState('30 days');
  const paths = {
    '7 days': 'M0 86 C34 80 40 58 71 65 S116 91 145 54 S188 58 216 35 S262 48 290 18',
    '30 days': 'M0 92 C24 86 32 68 55 74 S86 49 111 59 S147 72 171 43 S202 48 225 26 S265 34 290 13',
    '90 days': 'M0 90 C25 94 30 70 58 78 S92 62 116 66 S145 47 169 54 S205 30 226 38 S263 24 290 10',
  };
  return (
    <div className={`chart-panel ${compact ? 'chart-panel--compact' : ''}`}>
      <div className="chart-panel-head"><div><span className="micro-label">PERFORMANCE</span><h4>Business overview</h4></div><div className="chart-periods">{Object.keys(paths).map((p) => <button key={p} className={period === p ? 'active' : ''} onClick={() => setPeriod(p)}>{p}</button>)}</div></div>
      <div className="chart-main"><div className="chart-y-labels"><span>16L</span><span>12L</span><span>8L</span><span>4L</span></div><div className="chart-graphic"><div className="chart-grid-lines"><i/><i/><i/><i/></div><svg viewBox="0 0 290 112" preserveAspectRatio="none" role="img" aria-label={`Illustrative revenue trend for ${period}`}><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#27C982" stopOpacity=".26"/><stop offset="100%" stopColor="#27C982" stopOpacity="0"/></linearGradient></defs><path d={`${paths[period]} L290 112 L0 112 Z`} fill="url(#chartFill)"/><path d={paths[period]} fill="none" stroke="#38D995" strokeWidth="2.1" vectorEffect="non-scaling-stroke"/><circle cx="225" cy={period === '7 days' ? '35' : period === '30 days' ? '26' : '38'} r="4" fill="#38D995" stroke="#0D120F" strokeWidth="2"/></svg><div className="chart-x-labels"><span>Week 01</span><span>Week 02</span><span>Week 03</span><span>Week 04</span></div></div></div>
    </div>
  );
}

function DashboardPreview({ compact = false, variant = 'hero' }) {
  return (
    <div className={`dashboard-preview dashboard-preview--${variant} ${compact ? 'dashboard-preview--compact' : ''}`}>
      <div className="dashboard-topbar"><div className="dashboard-brand"><LogoOrb small/><span>ORVANTA <small>/ WORKSPACE</small></span></div><div className="dashboard-search"><Search size={13}/><span>Search anything</span><kbd>⌘ K</kbd></div><div className="dashboard-user"><span className="online-dot"/><span>Workspace live</span><div className="avatar-stack"><i>DA</i><i>MK</i></div></div></div>
      <div className="dashboard-content">
        <aside className="dashboard-sidebar"><div className="side-label">WORKSPACE</div><div className="side-link side-link--active"><PanelTop size={14}/>Overview</div><div className="side-link"><Users size={14}/>Customers</div><div className="side-link"><Wallet size={14}/>Finance</div><div className="side-link"><Layers3 size={14}/>Projects</div><div className="side-link"><Workflow size={14}/>Automation</div><div className="side-link"><ChartNoAxesCombined size={14}/>Analytics</div><div className="side-separator"/><div className="side-label">INTELLIGENCE</div><div className="side-link"><Sparkles size={14}/>ORVANTA AI</div><div className="sidebar-bottom"><div className="sidebar-help"><CircleHelp size={14}/>Help centre</div></div></aside>
        <main className="dashboard-main"><div className="dash-welcome"><div><span className="micro-label">MONDAY, DECEMBER 20</span><h3>Good morning, Danish <span>✦</span></h3><p>Here's what's happening across your workspace.</p></div><button className="dash-date">Last 30 days <ChevronDown size={12}/></button></div>
          <div className="metric-grid"><Metric label="Total revenue" value="₹12.8L" change="12.4%" icon={<Wallet size={14}/>} /><Metric label="New customers" value="248" change="8.2%" icon={<Users size={14}/>} /><Metric label="Active projects" value="24" change="On track" icon={<Layers3 size={14}/>} /><Metric label="Workflows run" value="1,284" change="18.6%" icon={<Workflow size={14}/>} /></div>
          <div className="dashboard-lower"><DashboardChart compact/><div className="activity-panel"><div className="activity-head"><strong>Recent activity</strong><MoreHorizontal size={16}/></div><ActivityRow icon={<Users size={13}/>} title="New customer added" meta="2 minutes ago"/><ActivityRow icon={<CheckCircle2 size={13}/>} title="Project milestone done" meta="18 minutes ago"/><ActivityRow icon={<Workflow size={13}/>} title="Workflow completed" meta="36 minutes ago"/></div></div>
        </main>
      </div>
      <div className="dashboard-demo-watermark">ILLUSTRATIVE DEMO WORKSPACE</div>
    </div>
  );
}

function Metric({ label, value, change, icon }) {
  return <div className="metric-card"><div className="metric-card-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><small><span>{change}</span> <em>vs previous period</em></small></div>;
}

function ActivityRow({ icon, title, meta }) {
  return <div className="activity-row"><i>{icon}</i><div><strong>{title}</strong><small>{meta}</small></div></div>;
}

function SwarmBuild() {
  const root = useRef(null);
  const [skipped, setSkipped] = useState(() => { try { return sessionStorage.getItem('orvanta-swarm-skipped') === '1'; } catch { return false; } });
  const [progress, setProgress] = useState(0);
  const lastProgress = useRef(-1);
  const reduced = useReducedMotion();
  useGSAP(() => {
    if (skipped || reduced || window.innerWidth < 900) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=760',
          scrub: 0.75,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Keep React updates coarse-grained; GSAP owns frame-by-frame motion.
            const next = Math.round(self.progress * 20) * 5;
            if (next !== lastProgress.current) {
              lastProgress.current = next;
              setProgress(next);
            }
          },
        },
      });
      tl.fromTo('.build-sweep', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.9, ease: 'none', immediateRender: false }, 0)
        .fromTo('.agent-cursor', { x: 28, y: 20, opacity: 0 }, { x: 0, y: 0, opacity: 1, stagger: .12, duration: .72, ease: 'power2.out', immediateRender: false }, .12)
        // Keep the product UI partially visible at the start of the pinned scene.
        // This avoids a blank dashboard when the visitor first enters the pin.
        .fromTo('.build-fragment', { y: 12, opacity: 0.42, scale: .985 }, { y: 0, opacity: 1, scale: 1, stagger: .085, duration: .62, ease: 'power2.out', immediateRender: false }, .22)
        .fromTo('.build-complete-stamp', { opacity: 0.18, y: 8 }, { opacity: 1, y: 0, duration: .32, ease: 'power2.out', immediateRender: false }, 2.35);
      return () => tl.scrollTrigger?.kill();
    }, root);
    return () => ctx.revert();
  }, { scope: root, dependencies: [skipped, reduced], revertOnUpdate: true });

  const skip = () => {
    setSkipped(true);
    try { sessionStorage.setItem('orvanta-swarm-skipped', '1'); } catch { /* session storage can be unavailable */ }
    document.getElementById('hero')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  if (skipped) return null;

  return (
    <section className="swarm-section" ref={root} id="swarm-build">
      <div className="swarm-grid-bg"/>
      <div className="container-wide swarm-layout">
        <div className="swarm-copy"><Eyebrow>ORVANTA / SYSTEM BUILD</Eyebrow><h2>One workspace.<br/><span>Built together.</span></h2><p>Five specialist agents assemble a connected business workspace — one purposeful layer at a time.</p><div className="agent-list"><span><i/>Architect</span><span><i/>CRM Specialist</span><span><i/>Finance Specialist</span><span><i/>Intelligence Agent</span><span><i/>Operations Specialist</span></div><div className="build-progress"><div><span>BUILD SEQUENCE</span><strong>{reduced || window.innerWidth < 900 ? 'READY' : `${progress}%`}</strong></div><div className="progress-track"><i style={{ width: reduced || window.innerWidth < 900 ? '100%' : `${progress}%` }}/></div></div><button className="skip-build" onClick={skip}>Skip build <ArrowRight size={14}/></button></div>
        <div className="swarm-visual"><div className="build-window"><div className="build-window-top"><div className="window-dots"><i/><i/><i/></div><span>ORVANTA / CORE INITIALIZING</span><StatusPill>Agents online: 05</StatusPill></div><div className="build-window-body"><div className="build-topline"><div className="build-fragment"><span className="micro-label">CONNECTED WORKSPACE</span><strong>Business overview</strong></div><span className="build-fragment build-tag">WORKSPACE SYNCED</span></div><div className="build-kpis"><div className="build-fragment"><small>Revenue</small><strong>₹12.8L</strong><i/></div><div className="build-fragment"><small>Customers</small><strong>248</strong><i/></div><div className="build-fragment"><small>Operations</small><strong>86%</strong><i/></div></div><div className="build-chart build-fragment"><div className="chart-lines"><i/><i/><i/></div><svg viewBox="0 0 500 130" preserveAspectRatio="none"><path d="M0 104 C48 100 51 77 96 82 S160 92 192 61 S245 70 275 48 S340 64 369 31 S438 42 500 12" fill="none" stroke="#38D995" strokeWidth="2.5"/><path d="M0 104 C48 100 51 77 96 82 S160 92 192 61 S245 70 275 48 S340 64 369 31 S438 42 500 12 L500 130 L0 130Z" fill="url(#buildFill)" opacity=".42"/><defs><linearGradient id="buildFill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#27C982"/><stop offset="1" stopColor="#27C982" stopOpacity="0"/></linearGradient></defs></svg></div><div className="build-modules"><span className="build-fragment"><Users size={13}/> CRM connected</span><span className="build-fragment"><Wallet size={13}/> Finance active</span><span className="build-fragment"><Workflow size={13}/> Automation ready</span></div><div className="build-complete-stamp"><CheckCircle2 size={15}/> BUILD VERIFICATION: PASSED</div></div><div className="agent-cursor cursor--architect"><MousePointer2/><span>Architect</span></div><div className="agent-cursor cursor--crm"><MousePointer2/><span>CRM specialist</span></div><div className="agent-cursor cursor--finance"><MousePointer2/><span>Finance specialist</span></div><div className="agent-cursor cursor--ai"><MousePointer2/><span>Intelligence agent</span></div><div className="agent-cursor cursor--ops"><MousePointer2/><span>Operations</span></div><div className="build-sweep"/></div><div className="swarm-visual-caption"><span><i/> LIVE CONSTRUCTION SEQUENCE</span><span>SCROLL TO EXPLORE</span></div></div>
      </div>
    </section>
  );
}

function Hero() {
  return <section className="hero-section" id="hero"><div className="hero-glow hero-glow--one"/><div className="hero-glow hero-glow--two"/><div className="container-wide hero-content"><Reveal className="hero-copy" align="center"><Eyebrow>THE CONNECTED BUSINESS PLATFORM</Eyebrow><h1>One platform.<br/><span>Infinite possibilities.</span></h1><p>Bring your operations, customers, finance, projects and intelligence into one connected workspace.</p><div className="hero-actions"><Button href="#ecosystem" icon>Explore the platform</Button><Button href="/how-it-works" variant="secondary"><Play size={14} fill="currentColor"/> See how it works</Button></div><div className="hero-proof"><span><i/> One connected workspace</span><span><i/> Built to adapt</span><span><i/> Intelligence across operations</span></div></Reveal><Reveal className="hero-dashboard-wrap" delay={120}><div className="dashboard-ambient"/><DashboardPreview/></Reveal></div><div className="hero-bottom container-wide"><span>CONNECTED OPERATIONS</span><span>INTELLIGENCE</span><span>WORKFLOW AUTOMATION</span><span>BUSINESS CLARITY</span></div></section>;
}

function Ecosystem() {
  const [active, setActive] = useState('crm');
  const selected = modules.find((m) => m.id === active) || modules[0];
  const Icon = selected.icon;
  return <section className="section ecosystem-section" id="ecosystem"><div className="container-wide"><SectionIntro eyebrow="THE BUSINESS ECOSYSTEM" title={<>Your entire business.<br/><span>Finally, in sync.</span></>} text="Six connected capabilities. One workspace designed to help every part of your business work together."/><div className="ecosystem-layout"><div className="ecosystem-orbit"><div className="orbit orbit--outer"/><div className="orbit orbit--inner"/><div className="orbit-core"><LogoOrb/><strong>ORVANTA</strong><small>CONNECTED CORE</small></div><div className="orbit-nodes">{modules.map((m, i) => { const I = m.icon; return <button key={m.id} className={`orbit-node orbit-node--${i} ${active === m.id ? 'is-active' : ''}`} onClick={() => setActive(m.id)} aria-pressed={active === m.id}><span className={`module-icon module-icon--${m.color}`}><I size={18}/></span><span>{m.short}</span></button>; })}</div><div className="orbit-particle orbit-particle--a"/><div className="orbit-particle orbit-particle--b"/></div><div className="module-detail"><div className="module-detail-head"><IconTile><Icon size={20}/></IconTile><span className="micro-label">CONNECTED MODULE / 0{modules.findIndex((m) => m.id === active) + 1}</span></div><AnimatePresence mode="wait"><motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}><h3>{selected.name}</h3><p>{selected.desc}</p><div className="module-detail-box"><span>HOW IT CONNECTS</span><p>{selected.detail}</p></div></motion.div></AnimatePresence><div className="module-selector">{modules.map((m) => <button key={m.id} onClick={() => setActive(m.id)} className={active === m.id ? 'is-active' : ''}>{m.short}</button>)}</div><TextLink href="#ai-assistant">Explore connected intelligence</TextLink></div></div><div className="ecosystem-foot"><span><i/> SIX CONNECTED MODULES</span><span>ONE SHARED BUSINESS CONTEXT</span><span>BUILT TO WORK TOGETHER</span></div></div></section>;
}

function AISection() {
  const prompts = ['Summarise business performance this month','Which customers need a follow-up?','What should my team prioritise today?'];
  const answers = [
    'Your illustrative business snapshot shows revenue trending upward. Customer acquisition is also increasing. Review retention and delivery capacity to understand whether the growth is sustainable.',
    'Three sample customer records are marked for follow-up in this demo workspace. Review their latest activity and assign an owner before taking action.',
    'Based on this sample workspace: review two approaching project milestones, confirm pending customer follow-ups and check one workflow that needs attention.',
  ];
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [thinking, setThinking] = useState(false);
  const send = (value) => { if (!value.trim() || thinking) return; setInput(''); setResponse(''); setThinking(true); const found = prompts.findIndex((p) => p.toLowerCase() === value.toLowerCase()); window.setTimeout(() => { setResponse(answers[found >= 0 ? found : 0]); setThinking(false); }, 800); };
  return <section className="section ai-section" id="ai-assistant"><div className="ai-bg-orb"/><div className="container-wide ai-layout"><div className="ai-copy"><Eyebrow>INTELLIGENCE ACROSS YOUR BUSINESS</Eyebrow><h2>Meet the intelligence<br/><span>behind your business.</span></h2><p>More than a chatbot. An intelligent layer that helps you understand information, connect context and decide what deserves attention.</p><div className="ai-capabilities"><div><IconTile><ChartNoAxesCombined size={18}/></IconTile><span><strong>Business intelligence</strong><small>Understand performance and trends.</small></span></div><div><IconTile><Workflow size={18}/></IconTile><span><strong>Smart automation</strong><small>Find repeatable work and connect it.</small></span></div><div><IconTile><Users size={18}/></IconTile><span><strong>Customer intelligence</strong><small>Surface activity and follow-ups.</small></span></div><div><IconTile><Layers3 size={18}/></IconTile><span><strong>Team productivity</strong><small>Bring projects and priorities into focus.</small></span></div></div><span className="demo-note"><span/> Frontend demo · Sample responses · No live business data connected</span></div><div className="ai-workspace"><div className="ai-workspace-top"><div className="ai-orb"><LogoOrb/></div><div><strong>ORVANTA Intelligence</strong><small><i/> Ready to explore</small></div><button className="icon-only" aria-label="AI assistant options"><MoreHorizontal size={18}/></button></div><div className="ai-chat-body"><div className="ai-greeting"><span className="ai-mini-orb"><Sparkles size={17}/></span><div><strong>What would you like to understand?</strong><p>Ask a question about the sample business workspace.</p></div></div><div className="prompt-list">{prompts.map((p) => <button key={p} onClick={() => send(p)}>{p}<ArrowUpRight size={13}/></button>)}</div>{thinking && <div className="thinking-row"><span className="thinking-dots"><i/><i/><i/></span><span>Reviewing sample workspace…</span></div>}{response && <div className="ai-response"><div><Sparkles size={14}/> ORVANTA INSIGHT</div><p>{response}</p><small>Illustrative response · Simulated demo</small></div>}</div><form className="ai-input-row" onSubmit={(e) => { e.preventDefault(); send(input); }}><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about your business..." aria-label="Ask the ORVANTA demo assistant"/><button type="submit" disabled={!input.trim() || thinking} aria-label="Send question"><Send size={16}/></button></form><div className="ai-workspace-footer"><span><span className="online-dot"/> DEMO ENVIRONMENT</span><span>Responses are simulated</span></div></div></div></section>;
}

function AutomationSection() {
  return <section className="section automation-section" id="automation"><div className="container-wide"><div className="automation-heading"><SectionIntro eyebrow="AUTOMATION PLAYGROUND" title={<>Stop repeating.<br/><span>Start automating.</span></>} text="Build a workflow, connect the steps and see how work can move automatically across your business."/><div className="automation-note"><Zap size={17}/><span>Interactive builder<br/><small>Drag, connect, configure and run a simulated workflow.</small></span></div></div><Reveal className="workflow-reveal"><WorkflowBuilder/></Reveal><div className="automation-bottom"><span><i/> WORKFLOW BUILDER DEMO</span><span>SIMULATED EXECUTION · NO LIVE INTEGRATIONS</span></div></div></section>;
}

function HowItWorksStrip() {
  const [active, setActive] = useState(0);
  const steps = [
    { n: '01', title: 'Connect your business', desc: 'Bring disconnected customer, finance, project and team activities into one shared workspace.', icon: Network, items: ['CRM & customers', 'Finance & invoices', 'Projects & teams'] },
    { n: '02', title: 'Organise everything', desc: 'Create structure around people, responsibilities, information and repeatable workflows.', icon: Boxes, items: ['Shared workspace', 'Connected workflows', 'Clear ownership'] },
    { n: '03', title: 'Grow with intelligence', desc: 'Understand performance, discover patterns and make the next decision with more context.', icon: TrendingUp, items: ['Business insights', 'AI assistance', 'Operational visibility'] },
  ];
  const current = steps[active]; const CurrentIcon = current.icon;
  return <section className="section how-strip" id="how-it-works"><div className="container-wide"><SectionIntro eyebrow="HOW ORVANTA WORKS" title={<>From scattered operations<br/><span>to one connected business.</span></>} text="A clearer way to connect, organise and grow — built around the way your business works."/><div className="journey-layout"><div className="journey-steps">{steps.map((s, i) => <button key={s.n} className={`journey-step ${active === i ? 'is-active' : ''}`} onClick={() => setActive(i)}><span>{s.n}</span><strong>{s.title}</strong><ChevronRight size={17}/></button>)}</div><div className="journey-preview"><AnimatePresence mode="wait"><motion.div className="journey-preview-inner" key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3 }}><div className="journey-visual"><div className="journey-hub"><CurrentIcon size={28}/></div><div className="journey-spoke journey-spoke--one"/><div className="journey-spoke journey-spoke--two"/><div className="journey-spoke journey-spoke--three"/><div className="journey-mini journey-mini--one"><Users size={15}/></div><div className="journey-mini journey-mini--two"><Wallet size={15}/></div><div className="journey-mini journey-mini--three"><Layers3 size={15}/></div></div><div className="journey-copy"><span className="micro-label">STAGE {current.n}</span><h3>{current.title}</h3><p>{current.desc}</p><div className="journey-tags">{current.items.map((item) => <span key={item}><Check size={12}/>{item}</span>)}</div></div></motion.div></AnimatePresence></div></div><div className="how-strip-bottom"><TextLink href="/how-it-works">Explore the full process</TextLink><span>CONNECT · ORGANISE · GROW</span></div></div></section>;
}

function InsightsSection() {
  const [metric, setMetric] = useState('Revenue');
  const metrics = { Revenue: { value: '₹12.8L', delta: '+12.4%', note: 'Revenue is trending upward in this illustrative dataset.' }, Customers: { value: '248', delta: '+8.2%', note: 'New customer activity is increasing in this sample workspace.' }, Projects: { value: '87%', delta: '+5.6%', note: 'Project delivery is progressing across the sample portfolio.' }, Workflows: { value: '1,284', delta: '+18.6%', note: 'Workflow activity has increased in the sample period.' } };
  return <section className="section insights-section" id="insights"><div className="container-wide"><SectionIntro eyebrow="BUSINESS INSIGHTS" title={<>See the signals behind<br/><span>every decision.</span></>} text="Understand more than the numbers. Connect performance, discover patterns and see what deserves your attention."/><div className="insights-dashboard"><div className="insights-dashboard-top"><div><span className="micro-label">ORVANTA / BUSINESS INTELLIGENCE</span><h3>Business overview</h3></div><div className="dashboard-live-label"><span/> ILLUSTRATIVE DATASET</div></div><div className="insight-kpi-row">{Object.entries(metrics).map(([name, data]) => <button key={name} onClick={() => setMetric(name)} className={`insight-kpi ${metric === name ? 'is-active' : ''}`}><span>{name}</span><strong>{data.value}</strong><small>{data.delta} <em>vs previous period</em></small></button>)}</div><div className="insights-main-grid"><div className="insights-chart-card"><div className="insights-chart-head"><div><span className="micro-label">PERFORMANCE TREND</span><h4>{metric} over time</h4></div><span className="chart-chip">Last 30 days <ChevronDown size={12}/></span></div><div className="insights-chart"><svg viewBox="0 0 600 210" preserveAspectRatio="none"><defs><linearGradient id="insightFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#27C982" stopOpacity=".22"/><stop offset="1" stopColor="#27C982" stopOpacity="0"/></linearGradient></defs><path d="M0 160 C48 151 64 129 104 139 S160 163 205 112 S272 124 310 91 S360 105 410 64 S470 83 510 38 S558 46 600 18 L600 210 L0 210Z" fill="url(#insightFill)"/><path d="M0 160 C48 151 64 129 104 139 S160 163 205 112 S272 124 310 91 S360 105 410 64 S470 83 510 38 S558 46 600 18" fill="none" stroke="#38D995" strokeWidth="2.6" vectorEffect="non-scaling-stroke"/><circle cx="510" cy="38" r="5" fill="#38D995" stroke="#0D120F" strokeWidth="3"/></svg><div className="insight-chart-labels"><span>01 Dec</span><span>08 Dec</span><span>15 Dec</span><span>20 Dec</span></div></div></div><div className="business-signal-card"><div className="signal-head"><IconTile><Lightbulb size={18}/></IconTile><span className="micro-label">BUSINESS SIGNAL</span></div><span className="signal-tag">OPPORTUNITY TO EXPLORE</span><h4>{metric} is moving in a positive direction.</h4><p>{metrics[metric].note} Compare related indicators before making a decision.</p><div className="signal-evidence"><span>SUPPORTING CONTEXT</span><div><Check size={13}/> Trend movement identified</div><div><Check size={13}/> Related metrics available</div></div></div></div></div><div className="insights-footer"><span><i/> BUSINESS INTELLIGENCE / SAMPLE WORKSPACE</span><span>All values are fictional demo data</span></div></div></section>;
}

function SolutionsSection() {
  const [stage, setStage] = useState('growth');
  const profiles = {
    small: { name: 'Small business', line: 'Start with clarity.', copy: 'A focused workspace for keeping customers, finances and everyday operations organised.', metrics: [['Customers','128'],['Revenue','₹4.2L'],['Tasks','18']], focus: ['Customer follow-ups','Income & expenses','Daily priorities'], modules: ['CRM','Finance','Tasks','Analytics'] },
    growth: { name: 'Growing business', line: 'Connect your momentum.', copy: 'Bring teams, projects and business workflows into one coordinated environment.', metrics: [['Customers','842'],['Revenue','₹12.8L'],['Projects','24']], focus: ['Team coordination','Connected workflows','Performance visibility'], modules: ['CRM','Finance','Projects','Automation','Analytics','AI'] },
    enterprise: { name: 'Enterprise', line: 'Orchestrate at scale.', copy: 'Explore a consolidated operating view for complex teams, departments and processes.', metrics: [['Business units','08'],['Teams','24'],['Workflows','186']], focus: ['Cross-team visibility','Operational reporting','Governance requirements'], modules: ['CRM','Finance','Projects','Automation','Analytics','AI','Teams'] },
  };
  const current = profiles[stage];
  return <section className="section solutions-section" id="solutions"><div className="container-wide"><SectionIntro eyebrow="SOLUTIONS BY BUSINESS SIZE" title={<>Built for where you are.<br/><span>Ready for where you're going.</span></>} text="One connected foundation, adapting to the way your business works and the complexity you need to manage."/><div className="solutions-explorer"><div className="solutions-side"><span className="micro-label">CHOOSE YOUR BUSINESS STAGE</span><div className="stage-selector">{[{id:'small',n:'01',title:'Start',sub:'Small business',icon:SproutIcon},{id:'growth',n:'02',title:'Scale',sub:'Growing business',icon:TrendingUp},{id:'enterprise',n:'03',title:'Orchestrate',sub:'Enterprise',icon:Network}].map((s) => { const I=s.icon; return <button key={s.id} className={stage === s.id ? 'is-active' : ''} onClick={() => setStage(s.id)}><span>{s.n}</span><I size={17}/><span className="stage-selector-copy"><strong>{s.title}</strong><small>{s.sub}</small></span><ChevronRight size={16}/></button>; })}</div><div className="solutions-principle"><Fingerprint size={17}/><p>One platform foundation. A workspace shaped around your needs.</p></div></div><div className="adaptive-workspace"><AnimatePresence mode="wait"><motion.div key={stage} className="adaptive-workspace-inner" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }}><div className="adaptive-top"><div><span className="micro-label">ADAPTIVE WORKSPACE / {current.name.toUpperCase()}</span><h3>{current.line}</h3><p>{current.copy}</p></div><StatusPill>Demo view</StatusPill></div><div className="adaptive-metrics">{current.metrics.map(([label,value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><div className="adaptive-bottom"><div><span className="micro-label">OPERATIONAL PRIORITIES</span>{current.focus.map((f) => <span className="priority-item" key={f}><Check size={12}/>{f}</span>)}</div><div><span className="micro-label">WORKSPACE MODULES</span><div className="adaptive-modules">{current.modules.map((m) => <span key={m}>{m}</span>)}</div></div></div></motion.div></AnimatePresence></div></div><p className="demo-disclaimer">Illustrative environments, not subscription entitlements or live business accounts.</p></div></section>;
}

function SproutIcon(props) { return <Activity {...props}/>; }

function TrustSection() {
  const [active, setActive] = useState('workspace');
  const content = {
    workspace: { title: 'See the product, not just the promise.', text: 'Explore real interface patterns and connected product demonstrations. The initial experience clearly separates working interactions from simulated data.', icon: Eye, tags: ['Product walkthroughs','Interactive demos','Clear product states'] },
    data: { title: 'Understand what the data represents.', text: 'Sample analytics, simulated AI responses and workflow demonstrations are labelled clearly so visitors can distinguish examples from connected business information.', icon: Database, tags: ['Illustrative data labels','Transparent demo states','Contextual explanations'] },
    control: { title: 'Know what is connected.', text: 'The product experience should explain which modules, integrations and permissions are actually available. Production security and compliance claims will be published only when verified.', icon: ShieldCheck, tags: ['Capability transparency','Documented controls','Verified claims only'] },
  };
  const current = content[active]; const I=current.icon;
  return <section className="section trust-section" id="trust"><div className="container-wide"><SectionIntro eyebrow="TESTIMONIALS & TRUST" title={<>Trust isn't claimed.<br/><span>It's demonstrated.</span></>} text="Confidence comes from understanding what a platform actually does, what the data means and how the experience works."/><div className="trust-layout"><div className="trust-story-column"><div className="trust-feature"><div className="trust-feature-top"><span className="micro-label">ORVANTA / PRODUCT TRANSPARENCY</span><IconTile><ShieldCheck size={19}/></IconTile></div><h3>Proof over promises.</h3><p>Explore the platform through clear demonstrations, honest product states and evidence-led communication.</p><div className="trust-proof-list"><span><Check size={14}/> Product demonstrations</span><span><Check size={14}/> Clearly labelled sample data</span><span><Check size={14}/> Verified customer evidence only</span></div></div><div className="customer-proof-placeholder"><span className="micro-label">CUSTOMER STORIES</span><strong>Real voices deserve real proof.</strong><p>Verified customer stories will be published here after approval and evidence review.</p><span className="placeholder-status"><Clock3 size={12}/> CUSTOMER EVIDENCE PENDING</span></div></div><div className="trust-explorer"><span className="micro-label">EXPLORE WHAT YOU CAN VERIFY</span><div className="trust-tabs">{[{id:'workspace',label:'Product'},{id:'data',label:'Data'},{id:'control',label:'Transparency'}].map((t) => <button key={t.id} className={active === t.id ? 'is-active' : ''} onClick={() => setActive(t.id)}>{t.label}</button>)}</div><AnimatePresence mode="wait"><motion.div key={active} className="trust-detail" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}><IconTile><I size={20}/></IconTile><h3>{current.title}</h3><p>{current.text}</p><div className="trust-detail-tags">{current.tags.map((t) => <span key={t}><Check size={12}/>{t}</span>)}</div></motion.div></AnimatePresence><div className="trust-note"><LockKeyhole size={15}/><span>Security, privacy and compliance statements will reflect verified production capabilities only.</span></div></div></div></div></section>;
}

function PricingSection() {
  const [billing, setBilling] = useState('annual');
  const [compare, setCompare] = useState(false);
  const plans = [
    { name: 'Essential', label: 'A clear place to start', desc: 'A considered foundation for organising essential business operations.', features: ['Core workspace concept','Essential business modules','Standard product experience'], featured: false },
    { name: 'Growth', label: 'For connected momentum', desc: 'A broader operating environment for teams coordinating more of the business.', features: ['Expanded workspace concept','Connected module options','Advanced workflow possibilities'], featured: true },
    { name: 'Enterprise', label: 'For complex organisations', desc: 'A configurable direction for organisations with specific operational needs.', features: ['Organisation-level requirements','Custom configuration discussion','Tailored commercial proposal'], featured: false },
  ];
  const addOns = [{name:'CRM & Customers',icon:Users},{name:'Finance',icon:Wallet},{name:'Automation',icon:Workflow},{name:'AI Intelligence',icon:Sparkles}];
  return <section className="section pricing-section" id="pricing"><div className="pricing-glow"/><div className="container-wide"><div className="pricing-heading"><SectionIntro eyebrow="PRICING / VALUE IN MOTION" title={<>The right foundation<br/><span>for your next chapter.</span></>} text="Start with a connected core. Explore additional capabilities as your business needs evolve." align="center" narrow/><div className="billing-toggle"><button className={billing === 'monthly' ? 'is-active' : ''} onClick={() => setBilling('monthly')}>Monthly view</button><button className={billing === 'annual' ? 'is-active' : ''} onClick={() => setBilling('annual')}>Annual view</button><span>Billing model not finalised</span></div></div><div className="pricing-cards">{plans.map((plan, i) => <Reveal key={plan.name} delay={i*100} className={`pricing-card ${plan.featured ? 'pricing-card--featured' : ''}`}><div className="pricing-card-top"><span className="micro-label">{`0${i+1}`} / CONCEPT PLAN</span>{plan.featured && <StatusPill>Featured concept</StatusPill>}</div><h3>{plan.name}</h3><strong className="pricing-position">{plan.label}</strong><p>{plan.desc}</p><div className="pricing-price"><strong>Coming soon</strong><span>Commercial terms in development</span></div><div className="pricing-feature-list">{plan.features.map((f) => <span key={f}><Check size={13}/>{f}</span>)}</div><a href="#final-cta" className={plan.featured ? 'button button--primary button--full' : 'button button--secondary button--full'}>Explore this direction <ArrowUpRight size={15}/></a></Reveal>)}</div><div className="add-on-panel"><div><span className="micro-label">EXPAND YOUR WORKSPACE</span><h3>Additional capabilities, when you need them.</h3><p>ORVANTA is being planned around a core subscription with optional modules. Final availability and pricing are not yet published.</p></div><div className="addon-grid">{addOns.map((m) => {const I=m.icon;return <span key={m.name}><I size={15}/>{m.name}</span>;})}</div></div><button className="comparison-link" onClick={() => setCompare((v) => !v)}>{compare ? 'Hide concept comparison' : 'View concept comparison'} <ChevronDown size={15} className={compare ? 'rotate-180' : ''}/></button><AnimatePresence>{compare && <motion.div className="comparison-table-wrap" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}><table className="comparison-table"><thead><tr><th>Concept area</th><th>Essential</th><th>Growth</th><th>Enterprise</th></tr></thead><tbody><tr><td>Core workspace</td><td>Concept</td><td>Concept</td><td>Configurable</td></tr><tr><td>Optional modules</td><td>To define</td><td>To define</td><td>To define</td></tr><tr><td>Usage limits</td><td>Pending</td><td>Pending</td><td>Pending</td></tr><tr><td>Commercial terms</td><td>Pending</td><td>Pending</td><td>Pending</td></tr></tbody></table><p className="comparison-disclaimer">Concept comparison only. This is not a live offer, feature entitlement or published pricing schedule.</p></motion.div>}</AnimatePresence><div className="pricing-footnote"><span><ShieldCheck size={14}/> Clear terms before commitment.</span><span>No prices or discounts are being advertised in this prototype.</span></div></div></section>;
}

function FinalCTA() {
  return <section className="final-section" id="final-cta">
    <div className="final-convergence" aria-hidden="true">
      <span className="convergence-line convergence-line--one"/><span className="convergence-line convergence-line--two"/><span className="convergence-line convergence-line--three"/><span className="convergence-line convergence-line--four"/>
      <div className="final-logo-aura" />
    </div>
    <div className="container final-content">
      <div className="final-brand-mark"><LogoOrb/></div>
      <Eyebrow>THE NEXT CHAPTER STARTS HERE</Eyebrow>
      <h2>Your entire business.<br/><span>Moving as one.</span></h2>
      <p>Bring operations, customers, teams and intelligence together in one connected workspace.</p>
      <div className="final-actions"><Button href="#footer" icon>Talk to our team</Button><Button href="/how-it-works" variant="secondary">Explore how it works <ArrowUpRight size={15}/></Button></div>
      <small>Connect the final contact or signup destination before launch.</small>
    </div>
  </section>;
}

function Footer() {
  const [open, setOpen] = useState('Product');
  const groups = [
    { title:'Product', links:[['Overview','#hero'],['Business ecosystem','#ecosystem'],['AI assistant','#ai-assistant'],['Automation','#automation'],['Business insights','#insights']] },
    { title:'Solutions', links:[['Small business','#solutions'],['Growing business','#solutions'],['Enterprise','#solutions'],['How it works','/how-it-works']] },
    { title:'Explore', links:[['Pricing','#pricing'],['Product demo','#automation'],['Trust & transparency','#trust'],['Contact','#final-cta']] },
    { title:'Company', links:[['About ORVANTA','#final-cta'],['Contact team','#final-cta'],['Careers','#final-cta'],['Updates','#final-cta']] },
  ];
  return <footer className="site-footer" id="footer"><div className="container-wide"><div className="footer-main"><div className="footer-brand-col"><Brand footer/><p>One connected workspace for business operations, intelligence and growth.</p><div className="footer-socials"><a href="#final-cta" aria-label="LinkedIn"><Network size={15}/></a><a href="#final-cta" aria-label="Website"><Globe2 size={15}/></a><a href="#final-cta" aria-label="Contact"><MessageSquare size={15}/></a></div><span className="footer-demo-note">WORKING BRAND / PRODUCT CONCEPT</span></div><div className="footer-links">{groups.map((group) => <div className={`footer-group ${open === group.title ? 'is-open' : ''}`} key={group.title}><button onClick={() => setOpen(open === group.title ? '' : group.title)}>{group.title}<ChevronDown size={14}/></button><div>{group.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div></div>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ORVANTA. Working brand.</span><div><a href="#final-cta">Privacy</a><a href="#final-cta">Terms</a><a href="#final-cta">Cookies</a></div><button onClick={() => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})}>Back to top <ArrowUp size={13}/></button></div></div></footer>;
}

function HomePage() {
  return <><Navbar/><main><SwarmBuild/><Hero/><Ecosystem/><AISection/><AutomationSection/><HowItWorksStrip/><InsightsSection/><SolutionsSection/><TrustSection/><PricingSection/><FinalCTA/></main><Footer/></>;
}

function SiteBackground() {
  return (
    <div className="site-background" aria-hidden="true">
      <BackgroundPaths className="background-paths--global" />
      <div className="site-background-vignette" />
    </div>
  );
}

export default function App() {
  const path = window.location.pathname;
  const isHowItWorks = path.startsWith('/how-it-works');
  useEffect(() => { document.title = isHowItWorks ? 'How ORVANTA Works — Connect. Organise. Grow.' : 'ORVANTA — One platform. Infinite possibilities.'; }, [isHowItWorks]);
  return (
    <div className="site-shell">
      <SiteBackground />
      <div className="site-content">
        {isHowItWorks ? <HowItWorksPage/> : <HomePage/>}
      </div>
    </div>
  );
}
