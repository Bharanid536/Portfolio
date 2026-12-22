import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Eye,
  GraduationCap,
  Heart,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  FILTER_TABS,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILLS_LEFT,
  SKILLS_RIGHT,
  STATS,
  type ProjectCaseStudy,
  type ProjectFilter,
} from './data/portfolioData';
import { FigmaShowcase } from './components/FigmaShowcase';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';
import { ScrollReveal } from './components/ScrollReveal';
import { StatCounter } from './components/StatCounter';
import { HeroBrushPortrait } from './components/HeroBrushPortrait';
import { GraphicDesignGallery } from './components/GraphicDesignGallery';

function BehanceMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.6 11.4c.7-.4 1.1-1.1 1.1-2 0-1.7-1.3-2.6-3.4-2.6H2v10.4h5.5c2.2 0 3.7-1.1 3.7-3 0-1.4-.6-2.4-1.6-2.8zM4.3 8.7h2.6c.9 0 1.5.4 1.5 1.1s-.6 1.1-1.5 1.1H4.3V8.7zm2.8 6.6H4.3v-2.6h2.9c1 0 1.7.4 1.7 1.3s-.7 1.3-1.8 1.3zM20.3 8.2h-4.6V6.8h4.6v1.4zm1.7 5.5c0-2.6-1.5-4.3-3.9-4.3-2.5 0-4.2 1.8-4.2 4.1 0 2.5 1.6 4.1 4.2 4.1 1.8 0 3.2-.8 3.7-2.4h-2c-.3.5-.9.8-1.6.8-1.1 0-1.9-.6-2-1.7H22v-.6zm-5.8-.9c.1-.9.8-1.6 1.8-1.6 1 0 1.7.7 1.8 1.6h-3.6z" />
    </svg>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>('All');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const activeSectionRef = useRef<string>('home');
  const manualScrollTargetRef = useRef<string | null>(null);
  const manualScrollTimerRef = useRef<number | null>(null);

  const setActiveSectionSafe = useCallback((nextId: string) => {
    if (activeSectionRef.current !== nextId) {
      activeSectionRef.current = nextId;
      setActiveSection(nextId);
    }
  }, []);

  // Deterministic scroll-spy with sticky-header offset, top/bottom clamps, and hysteresis
  useEffect(() => {
    const HEADER_HEIGHT = 64; // matches h-16 sticky header
    const HYSTERESIS_PX = 40;
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    let rafId = 0;

    const computeActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;
      const ACTIVATION_OFFSET = HEADER_HEIGHT + Math.min(120, Math.round(viewportHeight * 0.16));

      setScrolled(scrollY > 24);
      const maxScroll = scrollHeight - viewportHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0);

      // If user clicked a nav link, hold active highlight until scroll settles on target
      const lockedTarget = manualScrollTargetRef.current;
      if (lockedTarget) {
        const targetEl = document.getElementById(lockedTarget);
        if (targetEl) {
          const distance = Math.abs(targetEl.getBoundingClientRect().top - HEADER_HEIGHT);
          const atTop = lockedTarget === 'home' && scrollY <= 24;
          const atBottom =
            lockedTarget === sectionIds[sectionIds.length - 1] &&
            scrollY + viewportHeight >= scrollHeight - 8;
          if (distance <= 28 || atTop || atBottom) {
            manualScrollTargetRef.current = null;
            if (manualScrollTimerRef.current !== null) {
              window.clearTimeout(manualScrollTimerRef.current);
              manualScrollTimerRef.current = null;
            }
          } else {
            return;
          }
        }
      }

      // Clamp strictly to Home at the very top of the page
      if (scrollY < 48) {
        setActiveSectionSafe('home');
        return;
      }

      // Clamp strictly to the last section (Contact) when scrolled to bottom
      if (scrollY + viewportHeight >= scrollHeight - 8) {
        setActiveSectionSafe(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Find the last section whose top has crossed the activation line
      const sections = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.getBoundingClientRect().top } : null;
        })
        .filter((s): s is { id: (typeof sectionIds)[number]; top: number } => s !== null);

      if (sections.length === 0) return;

      const currentIdx = sections.findIndex((s) => s.id === activeSectionRef.current);
      let candidateId = sections[0].id;
      let candidateIdx = 0;

      for (let i = 0; i < sections.length; i += 1) {
        if (sections[i].top <= ACTIVATION_OFFSET) {
          candidateId = sections[i].id;
          candidateIdx = i;
        } else {
          break;
        }
      }

      // Apply hysteresis so tiny scroll jitters on section borders don't flip active state
      if (candidateId !== activeSectionRef.current && currentIdx !== -1) {
        if (candidateIdx > currentIdx) {
          // Moving downward: require next section to clearly cross the activation line
          if (sections[candidateIdx].top > ACTIVATION_OFFSET - HYSTERESIS_PX) {
            return;
          }
        } else if (candidateIdx < currentIdx) {
          // Moving upward: require current section to clearly drop below the activation line
          if (sections[currentIdx].top < ACTIVATION_OFFSET + HYSTERESIS_PX) {
            return;
          }
        }
      }

      setActiveSectionSafe(candidateId);
    };

    const scheduleCompute = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeActiveSection);
    };

    computeActiveSection();
    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    // Also observe section size/intersection changes to keep sync on dynamic filter/expand
    const observer = new IntersectionObserver(scheduleCompute, {
      rootMargin: `-${HEADER_HEIGHT}px 0px -40% 0px`,
      threshold: [0, 0.25, 0.5, 1],
    });
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (manualScrollTimerRef.current !== null) {
        window.clearTimeout(manualScrollTimerRef.current);
      }
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
      observer.disconnect();
    };
  }, [setActiveSectionSafe]);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(selectedFilter));
  }, [selectedFilter]);

  const visibleProjects = useMemo(() => {
    if (selectedFilter === 'All' && !showAllProjects) {
      return filteredProjects.slice(0, 4);
    }
    return filteredProjects;
  }, [filteredProjects, selectedFilter, showAllProjects]);

  const selectedProjectIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return filteredProjects.findIndex((p) => p.id === selectedProjectId);
  }, [filteredProjects, selectedProjectId]);

  const selectedProject: ProjectCaseStudy | null =
    selectedProjectIndex >= 0 ? filteredProjects[selectedProjectIndex] : null;

  const handleOpenProject = (project: ProjectCaseStudy) => {
    setSelectedProjectId(project.id);
  };

  const handlePrevProject = () => {
    if (selectedProjectIndex < 0 || filteredProjects.length === 0) return;
    const prevIdx = (selectedProjectIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[prevIdx].id);
  };

  const handleNextProject = () => {
    if (selectedProjectIndex < 0 || filteredProjects.length === 0) return;
    const nextIdx = (selectedProjectIndex + 1) % filteredProjects.length;
    setSelectedProjectId(filteredProjects[nextIdx].id);
  };

  const handleNavClick = (id: string) => {
    setActiveSectionSafe(id);
    setMobileMenuOpen(false);
    manualScrollTargetRef.current = id;
    if (manualScrollTimerRef.current !== null) {
      window.clearTimeout(manualScrollTimerRef.current);
    }
    manualScrollTimerRef.current = window.setTimeout(() => {
      manualScrollTargetRef.current = null;
      manualScrollTimerRef.current = null;
    }, 900);

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilterChange = (tab: ProjectFilter) => {
    setSelectedFilter(tab);
    if (tab !== 'All') {
      setShowAllProjects(true);
    }
  };

  const handleViewAllToggle = () => {
    if (selectedFilter !== 'All') {
      setSelectedFilter('All');
      setShowAllProjects(true);
      return;
    }
    setShowAllProjects((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#1F1F2E] bg-black/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-black/70 backdrop-blur-md'
        }`}
      >
        {/* Hairline neon scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left"
          style={{
            background: 'linear-gradient(90deg, #00A3FE 0%, #8f6bff 50%, #FC1D95 100%)',
            transform: `scaleX(${scrollProgress})`,
          }}
        />
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Left: Bold BG monogram logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="text-gradient-brand whitespace-nowrap shrink-0 text-2xl font-extrabold tracking-tight"
            aria-label="Bharanidharan G Home"
          >
            {PROFILE.monogram}
          </a>

          {/* Center: Single-line navigation links */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#00A3FE] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Primary CTA + Mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="btn-primary-neon btn-shimmer hidden whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-xs font-bold sm:inline-flex"
            >
              Let&apos;s Connect
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1F1F2E] bg-[#0A0A0F] text-white lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#1F1F2E] bg-[#050508]/95 px-5 py-4 backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#00A3FE]/10 text-[#00A3FE]'
                        : 'text-[#D4D4D8] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setContactOpen(true);
                }}
                className="btn-primary-neon mt-2 w-full rounded-full px-5 py-2.5 text-sm font-bold sm:hidden"
              >
                Let&apos;s Connect
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* 2. Hero Section */}
        <section id="home" className="scroll-mt-20 relative overflow-hidden pt-12 pb-12 sm:pt-16 lg:pt-20">
          {/* Subtle atmospheric top background glow */}
          <div
            className="animate-glow-breath pointer-events-none absolute -top-32 left-1/4 h-[380px] w-[380px] rounded-full blur-[120px]"
            style={{ backgroundColor: '#00A3FE' }}
          />
          <div
            className="animate-glow-breath-delayed pointer-events-none absolute top-0 right-1/4 h-[340px] w-[340px] rounded-full blur-[120px]"
            style={{ backgroundColor: '#FC1D95' }}
          />

          <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
              {/* Left column */}
              <div className="lg:col-span-7">
                <div
                  className="animate-hero-enter inline-flex items-center rounded-full border border-[#FC1D95]/75 bg-[#0A0A0F] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
                  style={{ animationDelay: '60ms' }}
                >
                  {PROFILE.badge}
                </div>

                <h1
                  className="animate-hero-enter mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[58px]"
                  style={{ animationDelay: '150ms' }}
                >
                  Hi, I&apos;m{' '}
                  <span className="text-gradient-animated block sm:inline">{PROFILE.name}</span>
                </h1>

                <p
                  className="animate-hero-enter mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
                  style={{ animationDelay: '240ms' }}
                >
                  {PROFILE.heroSubtitle}
                </p>

                <div
                  className="animate-hero-enter mt-8 flex flex-wrap items-center gap-4"
                  style={{ animationDelay: '330ms' }}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick('projects')}
                    className="btn-primary-neon btn-shimmer group inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold"
                  >
                    View My Work
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="btn-outline-rose group inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    <Eye className="h-4 w-4" />
                    View Resume
                  </button>
                </div>
              </div>

              {/* Right column: Portrait in rectangular neon brush-stroke frame */}
              <HeroBrushPortrait
                src={PROFILE.portrait}
                alt="Portrait of Bharanidharan G, UI/UX and Product Designer"
                monogram={PROFILE.monogram}
                hasError={portraitError}
                onError={() => setPortraitError(true)}
              />
            </div>

            {/* Full-width contact info strip directly below hero */}
            <div
              className="animate-hero-enter mt-14 rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F]/80 px-5 py-4 sm:px-7"
              style={{ animationDelay: '420ms' }}
            >
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#D4D4D8] lg:justify-between">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[#00A3FE]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#00A3FE]" />
                  <span>{PROFILE.email}</span>
                </a>

                <span className="hidden h-4 w-px bg-[#1F1F2E] lg:inline-block" aria-hidden="true" />

                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-[13px] tabular-nums transition-colors hover:text-[#00A3FE]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#00A3FE]" />
                  <span>{PROFILE.phone}</span>
                </a>

                <span className="hidden h-4 w-px bg-[#1F1F2E] lg:inline-block" aria-hidden="true" />

                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <MapPin className="h-4 w-4 shrink-0 text-[#00A3FE]" />
                  <span>{PROFILE.location}</span>
                </span>

                <span className="hidden h-4 w-px bg-[#1F1F2E] lg:inline-block" aria-hidden="true" />

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[#00A3FE]"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-[#00A3FE]" />
                  <span>LinkedIn</span>
                </a>

                <span className="hidden h-4 w-px bg-[#1F1F2E] lg:inline-block" aria-hidden="true" />

                <a
                  href={PROFILE.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[#00A3FE]"
                >
                  <BehanceMark className="h-4 w-4 shrink-0 text-[#00A3FE]" />
                  <span>Behance</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. About Me Section */}
        <section id="about" className="scroll-mt-20 border-t border-[#1F1F2E]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <ScrollReveal direction="left" className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FC1D95]">
                  About Me
                </p>
                <h2 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                  Designing Solutions That Make an{' '}
                  <span className="text-[#00A3FE]">Impact</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal
                direction="right"
                delay={100}
                className="space-y-4 text-[15px] leading-relaxed text-[#A1A1AA] lg:col-span-7 sm:text-base"
              >
                <p>
                  I&apos;m a UI/UX, Product, and Graphic Designer based in Chennai with 1.7 years of
                  hands-on experience transforming complex business workflows into clear, intuitive
                  digital products. From discovery research and user flows to wireframing,
                  interactive prototyping, and scalable design systems, I focus on balancing
                  usability with sharp visual craft.
                </p>
                <p>
                  Alongside product UI and branding visuals, I collaborate closely with developers
                  through structured Figma Inspect handoffs and bring concepts to life using
                  AI-assisted front-end workflows with React.js and Tailwind CSS — delivering
                  cohesive, end-to-end digital experiences built to ship.
                </p>
              </ScrollReveal>
            </div>

            {/* 4 dark stat cards with alternating neon icon badges & animated counters */}
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STATS.map((stat, idx) => {
                const isBlue = stat.accent === 'blue';
                return (
                  <ScrollReveal key={stat.label} direction="up" delay={idx * 85}>
                    <div
                      className={`h-full rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] p-6 ${
                        isBlue ? 'card-neon-hover' : 'card-rose-hover'
                      }`}
                    >
                      <div
                        className="icon-pop flex h-11 w-11 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: isBlue
                            ? 'rgba(0, 163, 254, 0.12)'
                            : 'rgba(252, 29, 149, 0.12)',
                          border: `1px solid ${
                            isBlue ? 'rgba(0, 163, 254, 0.35)' : 'rgba(252, 29, 149, 0.35)'
                          }`,
                          color: isBlue ? '#00A3FE' : '#FC1D95',
                        }}
                      >
                        {stat.icon === 'briefcase' && <Briefcase className="h-5 w-5" />}
                        {stat.icon === 'layers' && <Layers className="h-5 w-5" />}
                        {stat.icon === 'award' && <Award className="h-5 w-5" />}
                        {stat.icon === 'code' && <Code2 className="h-5 w-5" />}
                      </div>

                      <div className="mt-5 text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-3xl">
                        <StatCounter value={stat.value} />
                      </div>
                      <p className="mt-1 text-sm text-[#A1A1AA]">{stat.label}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Featured Projects ("Selected Work") */}
        <section id="projects" className="scroll-mt-20 border-t border-[#1F1F2E]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FC1D95]">
                    Featured Projects
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Selected Work
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleViewAllToggle}
                  className="group inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-[#1F1F2E] bg-[#0A0A0F] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#00A3FE]/60 hover:text-[#00A3FE]"
                >
                  {showAllProjects && selectedFilter === 'All' ? 'Show Featured (4)' : 'View All Projects'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </ScrollReveal>

            {/* Filter tabs */}
            <ScrollReveal delay={80}>
              <div
                className="mt-8 flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="Filter projects by discipline"
              >
                {FILTER_TABS.map((tab) => {
                  const active = selectedFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleFilterChange(tab)}
                      className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                        active
                          ? 'bg-[#00A3FE] text-[#020617] shadow-[0_0_20px_-6px_rgba(0,163,254,0.8)] scale-[1.03]'
                          : 'border border-[#1F1F2E] bg-[#0A0A0F] text-[#A1A1AA] hover:border-[#00A3FE]/40 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Project card grid or Graphic Design visual gallery */}
            {selectedFilter === 'Graphic Design' ? (
              <div className="animate-card-pop mt-9">
                <GraphicDesignGallery />
              </div>
            ) : (
              <div
                key={`${selectedFilter}-${showAllProjects}`}
                className={`mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                  visibleProjects.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                }`}
              >
                {visibleProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={handleOpenProject}
                  />
                ))}
              </div>
            )}

            {selectedFilter === 'All' && !showAllProjects && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllProjects(true)}
                  className="btn-outline-rose inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-semibold"
                >
                  Explore All {PROJECTS.length} Case Studies
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 5. Skills & Expertise (3-Column Signature Layout) */}
        <section id="skills" className="scroll-mt-20 border-t border-[#1F1F2E]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FC1D95]">
                My Skills
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Skills &amp; Expertise
              </h2>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Column: UX & Research */}
              <ScrollReveal direction="left" delay={60} className="lg:col-span-4">
                <div className="card-neon-hover rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] p-6 sm:p-7">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#00A3FE]">
                    UX &amp; Research
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {SKILLS_LEFT.map((skill) => (
                      <li
                        key={skill}
                        className="group flex items-center gap-3 text-sm text-[#D4D4D8] transition-transform duration-150 hover:translate-x-1"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-150 group-hover:scale-150"
                          style={{ backgroundColor: '#00A3FE' }}
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Center Column: Glowing Figma Ring */}
              <ScrollReveal direction="scale" delay={140} className="lg:col-span-4">
                <FigmaShowcase />
              </ScrollReveal>

              {/* Right Column: UI, Graphic & AI Dev */}
              <ScrollReveal direction="right" delay={200} className="lg:col-span-4">
                <div className="card-rose-hover rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] p-6 sm:p-7">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#FC1D95]">
                    UI, Graphic &amp; AI Dev
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {SKILLS_RIGHT.map((skill) => (
                      <li
                        key={skill}
                        className="group flex items-center gap-3 text-sm text-[#D4D4D8] transition-transform duration-150 hover:translate-x-1"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-150 group-hover:scale-150"
                          style={{ backgroundColor: '#FC1D95' }}
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* 6. Work Experience */}
        <section id="experience" className="scroll-mt-20 border-t border-[#1F1F2E]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FC1D95]">
                Experience
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Work Experience
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="gradient-border-panel card-neon-hover mt-10 rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="icon-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#00A3FE]/35 bg-[#00A3FE]/10 text-[#00A3FE]">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{EXPERIENCE.role}</h3>
                      <p className="mt-1 text-sm font-medium text-[#A1A1AA]">{EXPERIENCE.company}</p>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-[#FC1D95]/35 bg-[#FC1D95]/10 px-4 py-1.5 font-mono text-xs font-medium tabular-nums text-[#ff84c5]">
                    {EXPERIENCE.period}
                  </span>
                </div>

                <ul className="mt-7 space-y-3.5 border-t border-[#1F1F2E] pt-6">
                  {EXPERIENCE.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A3FE]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 7. Education & Certification */}
        <section id="education" className="scroll-mt-20 border-t border-[#1F1F2E]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FC1D95]">
                Education &amp; Certification
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Academic Background
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {EDUCATION.map((item, idx) => {
                const isBlue = item.accent === 'blue';
                return (
                  <ScrollReveal
                    key={item.institution}
                    direction={idx === 0 ? 'left' : 'right'}
                    delay={idx * 100}
                  >
                    <div
                      className={`h-full rounded-2xl border border-[#1F1F2E] bg-[#0A0A0F] p-6 sm:p-7 ${
                        isBlue ? 'card-neon-hover' : 'card-rose-hover'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className="icon-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: isBlue
                              ? 'rgba(0, 163, 254, 0.12)'
                              : 'rgba(252, 29, 149, 0.12)',
                            border: `1px solid ${
                              isBlue ? 'rgba(0, 163, 254, 0.35)' : 'rgba(252, 29, 149, 0.35)'
                            }`,
                            color: isBlue ? '#00A3FE' : '#FC1D95',
                          }}
                        >
                          {item.icon === 'graduation' ? (
                            <GraduationCap className="h-5 w-5" />
                          ) : (
                            <Award className="h-5 w-5" />
                          )}
                        </div>

                        <span className="whitespace-nowrap font-mono text-xs tabular-nums text-[#A1A1AA]">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-bold text-white">{item.institution}</h3>
                      <p
                        className="mt-1 text-sm font-medium"
                        style={{ color: isBlue ? '#67c8ff' : '#ff84c5' }}
                      >
                        {item.degree}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{item.detail}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Let's Connect Section */}
        <section id="contact" className="scroll-mt-20 border-t border-[#1F1F2E]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="scale">
              <div className="gradient-border-panel relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
                {/* Subtle dual-tone corner glow inside CTA panel */}
                <div
                  className="animate-glow-breath pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full blur-[90px]"
                  style={{ backgroundColor: '#00A3FE' }}
                />
                <div
                  className="animate-glow-breath-delayed pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full blur-[90px]"
                  style={{ backgroundColor: '#FC1D95' }}
                />

                <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  {/* Left column */}
                  <div className="lg:col-span-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FC1D95]">
                      Let&apos;s Connect
                    </p>
                    <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      Let&apos;s Work Together
                    </h2>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
                      Have a project in mind or want to say hi? Feel free to reach out!
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setContactOpen(true)}
                        className="btn-primary-neon btn-shimmer group inline-flex items-center gap-2 whitespace-nowrap rounded-full px-7 py-3 text-sm font-bold"
                      >
                        Get in Touch
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                {/* Right column: Icon-aligned contact list */}
                <div className="space-y-4 lg:col-span-6 lg:border-l lg:border-[#1F1F2E] lg:pl-10">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-transparent p-2 text-sm text-[#D4D4D8] transition-colors hover:border-[#1F1F2E] hover:bg-black/40 hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00A3FE]/30 bg-[#00A3FE]/10 text-[#00A3FE]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate font-medium">{PROFILE.email}</span>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="group flex items-center gap-3.5 rounded-xl border border-transparent p-2 text-sm text-[#D4D4D8] transition-colors hover:border-[#1F1F2E] hover:bg-black/40 hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FC1D95]/30 bg-[#FC1D95]/10 text-[#FC1D95]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[13px] font-medium tabular-nums">
                      {PROFILE.phone}
                    </span>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl p-2 text-sm text-[#D4D4D8]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00A3FE]/30 bg-[#00A3FE]/10 text-[#00A3FE]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="font-medium">{PROFILE.location}</span>
                  </div>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-transparent p-2 text-sm text-[#D4D4D8] transition-colors hover:border-[#1F1F2E] hover:bg-black/40 hover:text-white"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00A3FE]/30 bg-[#00A3FE]/10 text-[#00A3FE]">
                        <Linkedin className="h-4 w-4" />
                      </span>
                      <span className="truncate font-medium">{PROFILE.linkedinLabel}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#52525B] group-hover:text-[#00A3FE]" />
                  </a>

                  <a
                    href={PROFILE.behanceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-transparent p-2 text-sm text-[#D4D4D8] transition-colors hover:border-[#1F1F2E] hover:bg-black/40 hover:text-white"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FC1D95]/30 bg-[#FC1D95]/10 text-[#FC1D95]">
                        <BehanceMark className="h-4 w-4" />
                      </span>
                      <span className="truncate font-medium">{PROFILE.behanceLabel}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#52525B] group-hover:text-[#FC1D95]" />
                  </a>
                </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1F1F2E] bg-black py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 text-xs text-[#A1A1AA] sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {PROFILE.name}. All Rights Reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Designed &amp; Built with</span>
            <Heart className="h-3.5 w-3.5 fill-[#FC1D95] text-[#FC1D95]" aria-label="love" />
            <span>by {PROFILE.name}</span>
          </p>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        currentIndex={selectedProjectIndex}
        totalCount={filteredProjects.length}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
