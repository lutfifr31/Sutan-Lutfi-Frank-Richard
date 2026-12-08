import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, MapPin, X } from 'lucide-react';
import type { Language, ProjectFilter, ProjectItem } from './types/portfolio';
import {
  CERTIFICATIONS_LIST,
  DARK_SHOWCASE_CARDS,
  EDUCATION_TIMELINE,
  PROJECTS_LIST,
  SERVICES_LIST,
  TECHNICAL_ARSENAL,
  UI_COPY,
} from './data/portfolioData';
import { ArtworkCanvas } from './components/ArtworkCanvas';
import { DotMatrix } from './components/DotMatrix';
import { GithubIcon } from './components/Icons';
import { ProjectModal } from './components/ProjectModal';
import { ThreeRibbon } from './components/ThreeRibbon';
import { TiltCard } from './components/TiltCard';

const FontAndStyleInjector = () => {
  useEffect(() => {
    if (!document.getElementById('mondragon-google-fonts')) {
      const link = document.createElement('link');
      link.id = 'mondragon-google-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    if (!document.getElementById('mondragon-custom-styles')) {
      const style = document.createElement('style');
      style.id = 'mondragon-custom-styles';
      style.textContent = `
        html {
          scroll-behavior: smooth;
          background-color: #F2F2F0;
          color: #0D0D0D;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        body {
          margin: 0;
          overflow-x: hidden;
          background-color: #F2F2F0;
          color: #0D0D0D;
          -webkit-font-smoothing: antialiased;
        }
        .font-display { font-family: 'Inter Tight', sans-serif; }
        .font-mono-tech { font-family: 'JetBrains Mono', monospace; }
        ::selection { background: #0D0D0D; color: #F2F2F0; }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return null;
};

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('ALL');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredServiceArt, setHoveredServiceArt] = useState<string | null>(null);
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [briefName, setBriefName] = useState('');
  const [briefEmail, setBriefEmail] = useState('');
  const [briefTopic, setBriefTopic] = useState('2027 SWE / AI Internship');
  const [briefMessage, setBriefMessage] = useState('');
  const [briefSent, setBriefSent] = useState(false);

  const copy = UI_COPY[lang];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') return PROJECTS_LIST;
    return PROJECTS_LIST.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter]);

  const handleCopyGithub = () => {
    navigator.clipboard?.writeText('@lutfifr31');
    setCopiedHandle(true);
    setTimeout(() => setCopiedHandle(false), 2200);
  };

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBriefSent(true);
    setTimeout(() => {
      setBriefSent(false);
      setContactOpen(false);
      setBriefName('');
      setBriefEmail('');
      setBriefMessage('');
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F0] text-[#0D0D0D]">
      <FontAndStyleInjector />

      {/* =====================================================================
          TOP SWISS EDITORIAL NAVIGATION
         ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#F2F2F0]/90 backdrop-blur-md border-b border-[#D5D5D2]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 border border-[#0D0D0D] overflow-hidden">
              <ArtworkCanvas artKey="avatar" width={80} height={80} />
            </div>
            <span className="font-mono-tech text-xs font-medium tracking-wider">
              SLFR // 26
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 font-mono-tech text-xs tracking-wider">
            <a href="#home" className="hover:opacity-60 transition-opacity">
              {copy.nav.home}
            </a>
            <a href="#about" className="hover:opacity-60 transition-opacity">
              {copy.nav.about}
            </a>
            <a href="#projects" className="hover:opacity-60 transition-opacity">
              {copy.nav.projects}
            </a>
            <a href="#credentials" className="hover:opacity-60 transition-opacity">
              {copy.nav.credentials}
            </a>
            <a href="#contact" className="hover:opacity-60 transition-opacity">
              {copy.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex border border-[#0D0D0D] font-mono-tech text-[11px]">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 cursor-pointer transition-colors ${
                  lang === 'en' ? 'bg-[#0D0D0D] text-[#F2F2F0]' : 'hover:bg-[#EAEAE6]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('id')}
                className={`px-2 py-1 cursor-pointer transition-colors ${
                  lang === 'id' ? 'bg-[#0D0D0D] text-[#F2F2F0]' : 'hover:bg-[#EAEAE6]'
                }`}
              >
                ID
              </button>
            </div>

            <button
              onClick={() => setContactOpen(true)}
              className="font-mono-tech text-xs px-3.5 py-1.5 bg-[#0D0D0D] text-[#F2F2F0] hover:bg-[#0D0D0D]/85 transition-colors cursor-pointer"
            >
              {copy.nav.startProject}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          HERO SECTION (3D MODEL AT TOP + SWISS BRUTALIST TYPOGRAPHY)
         ===================================================================== */}
      <section id="home" className="border-b border-[#D5D5D2]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 pt-6 pb-12">
          {/* Top Coordinates Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D5D5D2] font-mono-tech text-[11px] tracking-wider text-[#0D0D0D]/70">
            <span>{copy.hero.topLeft}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {copy.hero.topMid}
            </span>
            <a
              href="https://github.com/lutfifr31"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0D0D0D] hover:underline"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              @lutfifr31
            </a>
          </div>

          {/* 3D Helical Ribbon Showcase Placed at the Top */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#D5D5D2]">
            <div className="lg:col-span-7 h-[280px] sm:h-[340px] lg:h-[390px] border-b lg:border-b-0 lg:border-r border-[#D5D5D2] relative overflow-hidden bg-[#EAEAE6]/60">
              <ThreeRibbon />
              <div className="absolute bottom-3 left-4 font-mono-tech text-[10px] tracking-widest uppercase text-[#0D0D0D]/60 pointer-events-none">
                WEBGL // INTERACTIVE HELICAL TOPOLOGY — MOVE CURSOR
              </div>
            </div>

            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-[#F2F2F0]">
              <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-wider text-[#0D0D0D]/70">
                <span>{copy.hero.subRight}</span>
                <span>CS &apos;30</span>
              </div>

              <div className="my-6">
                <div className="font-mono-tech text-xs tracking-wider text-[#0D0D0D]/70 mb-3">
                  {copy.hero.eyebrow}
                </div>
                <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[0.95] uppercase">
                  SUTAN LUTFI FRANK RICHARD
                </h1>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#D5D5D2]">
                {copy.hero.meta.map((item) => (
                  <div key={item.label}>
                    <div className="font-mono-tech text-[10px] tracking-widest text-[#0D0D0D]/55">
                      {item.label}
                    </div>
                    <div className="font-mono-tech text-[11px] font-medium mt-0.5">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Dot Matrix Banner */}
          <div className="relative border-b border-[#D5D5D2] h-[250px] sm:h-[280px] overflow-hidden">
            <DotMatrix />
            <div className="absolute inset-0 pointer-events-none p-5 md:p-8 flex flex-col justify-between">
              <div className="font-mono-tech text-[10px] tracking-widest text-[#0D0D0D]/60">
                {copy.hero.dotHint}
              </div>

              <div className="max-w-3xl bg-[#F2F2F0]/85 backdrop-blur-xs p-4 border border-[#0D0D0D]">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight uppercase">
                  {copy.hero.dotHeadlinePre}
                  <span className="bg-[#0D0D0D] text-[#F2F2F0] px-2 py-0.5">
                    {copy.hero.dotHeadlineAccent}
                  </span>
                  {copy.hero.dotHeadlinePost}
                </h2>
                <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#0D0D0D]/80">
                  <span>{copy.hero.dotBioLeft}</span>
                  <span className="font-mono-tech text-[11px] shrink-0">
                    {copy.hero.dotBioRight}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Project Index Strip */}
          <div className="pt-6">
            <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-wider text-[#0D0D0D]/65 mb-4">
              <span>{copy.hero.dragHint}</span>
              <span>01 — 08</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {PROJECTS_LIST.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className="text-left border border-[#D5D5D2] hover:border-[#0D0D0D] bg-[#EAEAE6]/50 p-2.5 transition-colors group cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden mb-2 border border-[#D5D5D2]">
                    <ArtworkCanvas artKey={proj.artKey} width={280} height={210} />
                  </div>
                  <div className="font-mono-tech text-[10px] text-[#0D0D0D]/60">
                    {proj.index} // {proj.year}
                  </div>
                  <div className="font-display text-xs font-bold truncate group-hover:underline">
                    {proj.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01 // ABOUT & HOVER-REVEAL CAPABILITIES TABLE
         ===================================================================== */}
      <section id="about" className="border-b border-[#D5D5D2]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0D0D0D] font-mono-tech text-xs tracking-wider mb-10">
            <span>{copy.about.headerLeft}</span>
            <span>{copy.about.headerRight}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-4">
              <div className="w-full max-w-[320px] aspect-[4/5] border border-[#0D0D0D] overflow-hidden">
                <ArtworkCanvas artKey="hero-portrait" width={480} height={600} />
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-between">
              <div>
                <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-snug mb-6">
                  {copy.about.bioLead}
                </p>
                <p className="text-base md:text-lg text-[#0D0D0D]/80 leading-relaxed max-w-3xl">
                  {copy.about.bioSub}
                </p>
              </div>

              {hoveredServiceArt && (
                <div className="hidden lg:flex items-center gap-4 mt-8 p-3 border border-[#0D0D0D] bg-[#EAEAE6] w-fit">
                  <div className="w-24 h-16 border border-[#0D0D0D] overflow-hidden">
                    <ArtworkCanvas artKey={hoveredServiceArt} width={240} height={160} />
                  </div>
                  <div className="font-mono-tech text-xs">
                    ACTIVE DISCIPLINE PREVIEW // {hoveredServiceArt.toUpperCase()}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Services Table */}
          <div className="border-t border-[#0D0D0D]">
            {SERVICES_LIST.map((srv) => (
              <div
                key={srv.index}
                onMouseEnter={() => setHoveredServiceArt(srv.artKey)}
                onMouseLeave={() => setHoveredServiceArt(null)}
                className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 py-5 px-3 border-b border-[#D5D5D2] hover:bg-[#0D0D0D] hover:text-[#F2F2F0] transition-colors"
              >
                <div className="md:col-span-1 font-mono-tech text-xs opacity-65">
                  {srv.index}
                </div>
                <div className="md:col-span-4 font-display text-xl md:text-2xl font-bold tracking-tight">
                  {srv.title}
                </div>
                <div className="md:col-span-5 text-sm opacity-80">
                  {srv.caption[lang]}
                </div>
                <div className="md:col-span-2 md:text-right font-mono-tech text-xs">
                  [{srv.tag}]
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 // SELECTED ENGINEERING & DESIGN WORKS (08)
         ===================================================================== */}
      <section id="projects" className="border-b border-[#D5D5D2]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0D0D0D] font-mono-tech text-xs tracking-wider mb-8">
            <span>{copy.projects.headerLeft}</span>
            <span>{copy.projects.headerRight}</span>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {copy.projects.filters.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`font-mono-tech text-xs px-3.5 py-2 border transition-colors cursor-pointer ${
                  activeFilter === tab.key
                    ? 'bg-[#0D0D0D] text-[#F2F2F0] border-[#0D0D0D]'
                    : 'bg-transparent text-[#0D0D0D] border-[#D5D5D2] hover:border-[#0D0D0D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 2-Column Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedProject(project)}
                className="border border-[#0D0D0D] bg-[#EAEAE6]/40 hover:bg-[#EAEAE6] transition-colors flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#0D0D0D] font-mono-tech text-[11px]">
                    <span>
                      {project.index} // {project.category[lang]}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <div className="w-full aspect-[16/10] overflow-hidden border-b border-[#0D0D0D] bg-[#0D0D0D]">
                    <ArtworkCanvas
                      artKey={project.artKey}
                      width={720}
                      height={450}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight mb-2 group-hover:underline">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#0D0D0D]/80 leading-relaxed mb-4">
                      {project.summary[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#D5D5D2] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[10px] px-2 py-0.5 border border-[#0D0D0D]/40 bg-[#F2F2F0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="font-mono-tech text-xs font-medium inline-flex items-center gap-1">
                    {copy.projects.inspectCta}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 // DARK EXPERIMENTAL LAB (#181818)
         ===================================================================== */}
      <section className="bg-[#181818] text-[#F2F2F0] border-b border-[#0D0D0D]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-20">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F2F2F0]/20 font-mono-tech text-xs tracking-wider mb-12 text-[#F2F2F0]/75">
            <span>{copy.darkLab.headerLeft}</span>
            <span>THREE.JS // FRAMER MOTION // DETERMINISTIC SYSTEMS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            <div className="border border-[#F2F2F0]/15 p-6 bg-[#111111]">
              <div className="font-mono-tech text-[11px] text-[#F2F2F0]/55 mb-2">
                {copy.darkLab.leftEyebrow}
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">
                {copy.darkLab.leftTitle}
              </h3>
              <p className="text-sm text-[#F2F2F0]/75 leading-relaxed">
                {copy.darkLab.leftBody}
              </p>
            </div>

            <div className="border border-[#F2F2F0]/15 p-6 bg-[#111111]">
              <div className="font-mono-tech text-[11px] text-[#F2F2F0]/55 mb-2">
                {copy.darkLab.rightEyebrow}
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">
                {copy.darkLab.rightTitle}
              </h3>
              <p className="text-sm text-[#F2F2F0]/75 leading-relaxed">
                {copy.darkLab.rightBody}
              </p>
            </div>
          </div>

          <div
            style={{ perspective: 1100 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {DARK_SHOWCASE_CARDS.map((card) => (
              <TiltCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 // EDUCATION, CREDENTIALS & TECHNICAL ARSENAL
         ===================================================================== */}
      <section id="credentials" className="border-b border-[#D5D5D2]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0D0D0D] font-mono-tech text-xs tracking-wider mb-12">
            <span>{copy.credentials.headerLeft}</span>
            <span>{copy.credentials.headerRight}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            {/* Education Timeline */}
            <div className="lg:col-span-6">
              <h3 className="font-mono-tech text-xs tracking-widest uppercase text-[#0D0D0D]/65 mb-5">
                {copy.credentials.eduTitle}
              </h3>
              <div className="space-y-4">
                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <div
                    key={idx}
                    className="border border-[#0D0D0D] p-5 bg-[#EAEAE6]/45"
                  >
                    <div className="font-mono-tech text-xs text-[#0D0D0D]/65 mb-1">
                      {edu.period}
                    </div>
                    <div className="font-display text-lg font-extrabold">
                      {edu.institution}
                    </div>
                    <div className="text-sm font-semibold mt-1">
                      {edu.degree[lang]}
                    </div>
                    <p className="text-xs text-[#0D0D0D]/75 mt-2 leading-relaxed">
                      {edu.note[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Certifications */}
            <div className="lg:col-span-6">
              <h3 className="font-mono-tech text-xs tracking-widest uppercase text-[#0D0D0D]/65 mb-5">
                {copy.credentials.certTitle}
              </h3>
              <div className="border-t border-[#0D0D0D]">
                {CERTIFICATIONS_LIST.map((cert, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 border-b border-[#D5D5D2] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <div>
                      <div className="font-display text-sm font-bold">
                        {cert.title}
                      </div>
                      <div className="text-xs text-[#0D0D0D]/75">
                        {cert.detail[lang]}
                      </div>
                    </div>
                    <div className="font-mono-tech text-[11px] text-[#0D0D0D]/60 shrink-0">
                      {cert.date}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Arsenal Matrix */}
          <div>
            <h3 className="font-mono-tech text-xs tracking-widest uppercase text-[#0D0D0D]/65 mb-5">
              {copy.credentials.arsenalTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TECHNICAL_ARSENAL.map((group) => (
                <div
                  key={group.index}
                  className="border border-[#0D0D0D] p-5 bg-[#F2F2F0]"
                >
                  <div className="font-mono-tech text-xs text-[#0D0D0D]/60 mb-1">
                    {group.index}
                  </div>
                  <div className="font-display text-lg font-extrabold mb-3">
                    {group.group}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-tech text-[11px] px-2 py-0.5 border border-[#D5D5D2] bg-[#EAEAE6]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05 // CONTACT & FOOTER
         ===================================================================== */}
      <footer id="contact" className="bg-[#F2F2F0]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0D0D0D] font-mono-tech text-xs tracking-wider mb-12">
            <span>{copy.contact.headerLeft}</span>
            <span>{copy.contact.headerRight}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#D5D5D2]">
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight uppercase leading-none mb-4">
                {copy.contact.ctaTitle}
              </h2>
              <p className="text-base text-[#0D0D0D]/80 max-w-2xl leading-relaxed">
                {copy.contact.ctaSub}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <button
                onClick={handleCopyGithub}
                className="inline-flex items-center gap-2 font-mono-tech text-xs px-4 py-3 border border-[#0D0D0D] hover:bg-[#EAEAE6] transition-colors cursor-pointer"
              >
                {copiedHandle ? (
                  <>
                    <Check className="w-4 h-4" />
                    {copy.contact.copiedBtn}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    {copy.contact.copyBtn}
                  </>
                )}
              </button>

              <button
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center gap-2 font-mono-tech text-xs px-5 py-3 bg-[#0D0D0D] text-[#F2F2F0] hover:bg-[#0D0D0D]/85 transition-colors cursor-pointer"
              >
                <span>{copy.contact.startBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-xs text-[#0D0D0D]/65">
            <span>© 2026 SUTAN LUTFI FRANK RICHARD — {copy.contact.footerNote}</span>
            <a
              href="https://github.com/lutfifr31"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0D0D0D] hover:underline"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              GITHUB.COM/LUTFIFR31
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      {/* Collaboration Brief Modal */}
      {contactOpen && (
        <div
          onClick={() => setContactOpen(false)}
          className="fixed inset-0 z-50 bg-[#0D0D0D]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#F2F2F0] border-2 border-[#0D0D0D] p-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#0D0D0D] mb-5">
              <span className="font-mono-tech text-xs font-bold">
                COLLABORATION BRIEF // @LUTFIFR31
              </span>
              <button
                onClick={() => setContactOpen(false)}
                className="p-1 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#F2F2F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {briefSent ? (
              <div className="py-10 text-center font-mono-tech text-sm">
                BRIEF LOGGED — REACH OUT DIRECTLY VIA GITHUB @LUTFIFR31
              </div>
            ) : (
              <form onSubmit={handleBriefSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono-tech text-[11px] mb-1">
                    NAME / ORGANIZATION
                  </label>
                  <input
                    required
                    value={briefName}
                    onChange={(e) => setBriefName(e.target.value)}
                    placeholder="e.g. Google STEP Recruiter / Studio Lead"
                    className="w-full px-3 py-2 border border-[#0D0D0D] bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] mb-1">
                    EMAIL ADDRESS
                  </label>
                  <input
                    required
                    type="email"
                    value={briefEmail}
                    onChange={(e) => setBriefEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3 py-2 border border-[#0D0D0D] bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] mb-1">
                    INQUIRY TRACK
                  </label>
                  <select
                    value={briefTopic}
                    onChange={(e) => setBriefTopic(e.target.value)}
                    className="w-full px-3 py-2 border border-[#0D0D0D] bg-white text-sm"
                  >
                    <option>2027 SWE / AI Internship</option>
                    <option>Full-Stack Web / React + SQL Build</option>
                    <option>AI / Computer Vision Prototype</option>
                    <option>UI/UX & Brand Identity</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] mb-1">
                    PROJECT OR ROLE BRIEF
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={briefMessage}
                    onChange={(e) => setBriefMessage(e.target.value)}
                    placeholder="Tell me about the timeline, scope, or team..."
                    className="w-full px-3 py-2 border border-[#0D0D0D] bg-white text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#0D0D0D] text-[#F2F2F0] font-mono-tech text-xs tracking-wider hover:bg-[#0D0D0D]/85 cursor-pointer"
                >
                  SEND BRIEF ↗
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;