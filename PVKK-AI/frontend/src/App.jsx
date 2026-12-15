import React, { useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, Bot, Building2, ChevronDown,
  GraduationCap, Globe2, Menu, MessageCircle, Mic, Search, Send,
  ShieldCheck, Sparkles, Users, X, Zap, MapPin, Phone, ExternalLink,
  Cpu, LibraryBig, BriefcaseBusiness
} from 'lucide-react';

const college = {
  name: 'PVKK Institute of Technology',
  short: 'PVKK AI',
  address: 'Sanapa Road, Alamuru (P), Rudrampeta, Anantapuramu, Andhra Pradesh, India',
  phone: '+91 9550616861',
  website: 'https://www.pvkkit.ac.in/',
  email: 'principal.3n@jntua.ac.in',
  established: '2008'
};

const programs = [
  { tag: 'DIPLOMA', title: 'Computer Engineering', code: 'CME', icon: Cpu, note: 'Polytechnic programme' },
  { tag: 'DIPLOMA', title: 'Electronics & Communication', code: 'ECE', icon: Zap, note: 'Polytechnic programme' },
  { tag: 'DIPLOMA', title: 'Electrical & Electronics', code: 'EEE', icon: Zap, note: 'Polytechnic programme' },
  { tag: 'DIPLOMA', title: 'Civil Engineering', code: 'CE', icon: Building2, note: 'Polytechnic programme' },
  { tag: 'DIPLOMA', title: 'Mechanical Engineering', code: 'ME', icon: Cpu, note: 'Polytechnic programme' },
  { tag: 'UG', title: 'Computer Science & Engineering', code: 'CSE', icon: Cpu, note: 'B.Tech programme' }
];

const copy = {
  en: {
    nav: ['Overview', 'Programmes', 'About', 'Contact'],
    badge: 'A smarter way to explore your college',
    titleA: 'Your college,',
    titleB: 'one intelligent',
    titleC: 'conversation.',
    subtitle: 'Explore college information, programmes and resources. Ask PVKK AI in English or Telugu — anytime.',
    ask: 'Ask PVKK AI anything...',
    explore: 'Explore programmes',
    learn: 'Discover PVKK',
    stats: ['Established', 'Programmes & pathways', 'Languages'],
    programmes: 'Explore programmes',
    programmesSub: 'Find the academic pathway that matches your goals.',
    all: 'View official website',
    assistant: 'Meet your AI assistant',
    assistantSub: 'Ask a question. Get guided to relevant college information.',
    about: 'Built to make college information easier to find.',
    aboutSub: 'PVKK AI is a student-built demo concept that brings publicly available college information into one simple experience.',
    contact: 'Find the college',
    contactSub: 'Use the official website for verified and updated information.',
    footer: 'Independent student demo · Not an official PVKK service',
    send: 'Send',
    demo: 'Demo assistant',
    demoText: 'This preview uses sample responses. AI replies are powered by Gemini. College-specific details should still be verified with the official website.',
    suggestions: ['What diploma branches are listed?', 'Where is the college located?', 'How can I contact the college?']
  },
  te: {
    nav: ['Overview', 'Programmes', 'About', 'Contact'],
    badge: 'Mee college information ippudu inka sulabhanga',
    titleA: 'Mee college,',
    titleB: 'oka intelligent',
    titleC: 'conversation.',
    subtitle: 'College details, courses, resources explore cheyyandi. PVKK AI ni Telugu leda English lo adagandi.',
    ask: 'PVKK AI ni em adagali?',
    explore: 'Programmes chudandi',
    learn: 'PVKK gurinchi',
    stats: ['Prarambham', 'Programmes & pathways', 'Languages'],
    programmes: 'Programmes explore cheyyandi',
    programmesSub: 'Mee goals ki saripoye academic pathway ni kanukkondi.',
    all: 'Official website chudandi',
    assistant: 'Mee AI assistant ni kalavandi',
    assistantSub: 'Question adagandi. Sambandhita college information pondandi.',
    about: 'College information ni sulabhanga pondadaniki.',
    aboutSub: 'PVKK AI anedi student-built demo concept. Public college information ni oke chota andistundi.',
    contact: 'College location',
    contactSub: 'Verified and updated information kosam official website chudandi.',
    footer: 'Independent student demo · Official PVKK service kaadu',
    send: 'Send',
    demo: 'Demo assistant',
    demoText: 'Idi sample responses tho panichese preview. Live AI mariyu verified college documents next stage lo connect chestham.',
    suggestions: ['Diploma branches enti?', 'College ekkada undi?', 'College ni ela contact cheyyali?']
  }
};

function answerFor(q, lang) {
  const s = q.toLowerCase();
  if (s.includes('branch') || s.includes('course') || s.includes('diploma') || s.includes('cme')) {
    return lang === 'te'
      ? 'Official website lo Diploma programmes ga Computer Engineering (CME), Civil, ECE, EEE mariyu Mechanical Engineering list ayyayi. Latest intake, syllabus mariyu admission details ni college tho confirm cheyyandi.'
      : 'The official website lists Diploma programmes including Computer Engineering (CME), Civil, ECE, EEE and Mechanical Engineering. Please confirm current intake, syllabus and admission details with the college.';
  }
  if (s.includes('where') || s.includes('address') || s.includes('location') || s.includes('ekkada')) {
    return lang === 'te'
      ? `College address: ${college.address}.`
      : `The published college address is: ${college.address}.`;
  }
  if (s.includes('contact') || s.includes('phone') || s.includes('email') || s.includes('number')) {
    return lang === 'te'
      ? `Official website lo kanipinche contact: ${college.phone} · ${college.email}. Details marochu kabatti official website lo verify cheyyandi.`
      : `The official site currently displays ${college.phone} and ${college.email}. Please verify before relying on these details, as contact information can change.`;
  }
  return lang === 'te'
    ? 'Ee demo lo aa question ki verified answer ledu. Official website ni check cheyyandi. Next stage lo college PDFs, notices mariyu verified documents ni AI knowledge base ki add chestham.'
    : 'I do not have a verified answer for that in this demo. Please check the official website. In the next stage, we will add college PDFs, notices and verified documents to the AI knowledge base.';
}

function ChatPanel({ lang, onClose }) {
  const t = copy[lang];
  const [messages, setMessages] = useState([{ role: 'assistant', text: lang === 'te' ? 'Namaskaram! Nenu PVKK AI assistant ni. College gurinchi mee question adagandi.' : 'Hello! I’m the PVKK AI assistant. Ask me about the college.' }]);
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(text = value) {
    const question = text.trim();
    if (!question || busy) return;
    setMessages(m => [...m, { role: 'user', text: question }]);
    setValue('');
    setBusy(true);
    try {
      const response = await fetch('/.netlify/functions/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question, language: lang })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'The AI service is temporarily unavailable.');
      setMessages(m => [...m, {
        role: 'assistant',
        text: data.answer || 'I could not generate an answer. Please try again.',
        source: 'Gemini AI · Verify important details with the official college website'
      }]);
    } catch (error) {
      setMessages(m => [...m, {
        role: 'assistant',
        text: error.message || 'Connection failed. Please try again in a moment.'
      }]);
    } finally {
      setBusy(false);
    }
  }

  return <div className="chat-panel">
    <div className="chat-head">
      <div className="bot-avatar"><Bot size={19}/></div>
      <div><strong>PVKK AI</strong><span><i className="online-dot"/> {t.demo}</span></div>
      <button className="icon-btn close-chat" onClick={onClose} aria-label="Close chat"><X size={18}/></button>
    </div>
    <div className="demo-warning"><ShieldCheck size={15}/><span>{t.demoText}</span></div>
    <div className="chat-messages">
      {messages.map((m, i) => <div key={i} className={`message ${m.role}`}>
        <div className="message-avatar">{m.role === 'assistant' ? <Bot size={15}/> : 'You'}</div>
        <div className="message-body"><p>{m.text}</p>{m.source && <small>{m.source}</small>}</div>
      </div>)}
      {busy && <div className="typing">PVKK AI is preparing a demo reply…</div>}
    </div>
    {messages.length === 1 && <div className="suggestions">{t.suggestions.map(x => <button key={x} onClick={() => send(x)}>{x}<ArrowUpRight size={13}/></button>)}</div>}
    <form className="chat-input" onSubmit={e => {e.preventDefault(); send();}}>
      <input value={value} onChange={e => setValue(e.target.value)} placeholder={t.ask} aria-label={t.ask}/>
      <button type="submit" aria-label={t.send}><Send size={17}/></button>
    </form>
    <div className="chat-foot">PVKK AI · Student demo concept</div>
  </div>;
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = copy[lang];

  const nav = [
    ['Overview', '#home'], ['Programmes', '#programmes'], ['About', '#about'], ['Contact', '#contact']
  ];

  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="PVKK AI home">
        <div className="brand-mark"><Sparkles size={20}/></div>
        <div><strong>PVKK<span>AI</span></strong><small>SMART COLLEGE ASSISTANT</small></div>
      </a>
      <nav className={mobileMenu ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label, href], i) => <a key={href} href={href} onClick={() => setMobileMenu(false)}>{t.nav[i]}</a>)}
      </nav>
      <div className="top-actions">
        <button className="lang-toggle" onClick={() => setLang(lang === 'en' ? 'te' : 'en')}><Globe2 size={15}/>{lang === 'en' ? 'EN' : 'TE'} <ChevronDown size={13}/></button>
        <button className="header-cta" onClick={() => setChatOpen(true)}><MessageCircle size={16}/> Ask AI</button>
        <button className="icon-btn menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/><Sparkles size={14}/>{t.badge}</div>
          <h1>{t.titleA}<br/><span>{t.titleB}</span><br/>{t.titleC}</h1>
          <p className="hero-sub">{t.subtitle}</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => setChatOpen(true)}><Sparkles size={17}/> Talk to PVKK AI <ArrowRight size={16}/></button>
            <a className="secondary-btn" href="#programmes">{t.explore}<ArrowUpRight size={16}/></a>
          </div>
          <div className="trust-line"><ShieldCheck size={15}/> College information with source-aware answers — coming in the next stage</div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="hero-glow"/>
          <div className="hero-card">
            <div className="hero-card-top"><div className="mini-brand"><Sparkles size={15}/></div><span>PVKK INTELLIGENCE</span><i/></div>
            <div className="hero-card-title">Your campus.<br/><em>Your questions.</em></div>
            <div className="hero-chat-line user-line"><span>Can you help me explore PVKK?</span></div>
            <div className="hero-chat-line ai-line"><div className="tiny-bot"><Bot size={15}/></div><span>Of course. Let’s find the information you need.</span></div>
            <div className="hero-card-bottom"><span><i className="online-dot"/> ASSISTANT PREVIEW</span><span>01 / 04</span></div>
          </div>
          <div className="float-chip chip-top"><BookOpen size={16}/> Academic resources</div>
          <div className="float-chip chip-bottom"><Globe2 size={16}/> Telugu + English</div>
        </div>
      </section>

      <section className="stats section-wrap">
        <div className="stat"><span>01</span><strong>2008</strong><small>{t.stats[0]}</small></div>
        <div className="stat"><span>02</span><strong>5+</strong><small>{t.stats[1]}</small></div>
        <div className="stat"><span>03</span><strong>02</strong><small>{t.stats[2]}</small></div>
        <div className="stats-note"><span className="pulse"/> A simpler way to get campus information</div>
      </section>

      <section className="content-section section-wrap" id="programmes">
        <div className="section-heading"><div><div className="section-kicker">ACADEMIC PATHWAYS</div><h2>{t.programmes}</h2><p>{t.programmesSub}</p></div><a href={college.website} target="_blank" rel="noreferrer" className="text-link">{t.all}<ExternalLink size={15}/></a></div>
        <div className="program-grid">
          {programs.map((p, i) => <article className="program-card" key={p.code}>
            <div className="program-top"><span>{p.tag}</span><p>0{i+1}</p></div>
            <div className="program-icon"><p.icon size={21}/></div>
            <h3>{p.title}</h3><div className="program-bottom"><span>{p.code} · {p.note}</span><ArrowUpRight size={17}/></div>
          </article>)}
        </div>
        <p className="data-note">Programme names are a starter selection based on the public PVKK website. Confirm current offerings and intakes with the institution.</p>
      </section>

      <section className="about-band section-wrap" id="about">
        <div className="about-icon"><GraduationCap size={28}/></div>
        <div><div className="section-kicker">WHY PVKK AI</div><h2>{t.about}</h2><p>{t.aboutSub}</p></div>
        <a href={college.website} target="_blank" rel="noreferrer" className="circle-link" aria-label="Open official website"><ArrowUpRight/></a>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div><div className="section-kicker">GET CONNECTED</div><h2>{t.contact}</h2><p>{t.contactSub}</p></div>
        <div className="contact-details">
          <div><MapPin size={17}/><span>{college.address}</span></div>
          <div><Phone size={17}/><span>{college.phone}</span></div>
          <a href={college.website} target="_blank" rel="noreferrer"><ExternalLink size={17}/><span>Official PVKK website</span></a>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <a className="brand" href="#home"><div className="brand-mark"><Sparkles size={18}/></div><div><strong>PVKK<span>AI</span></strong><small>SMART COLLEGE ASSISTANT</small></div></a>
      <p>{t.footer}</p>
      <span>© {new Date().getFullYear()} · Demo build</span>
    </footer>

    {!chatOpen && <button className="floating-chat" onClick={() => setChatOpen(true)}><MessageCircle size={19}/> Ask PVKK AI</button>}
    {chatOpen && <><button className="chat-backdrop" aria-label="Close chat" onClick={() => setChatOpen(false)}/><ChatPanel lang={lang} onClose={() => setChatOpen(false)}/></>}
  </div>;
}
