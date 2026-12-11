import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Boxes,
  Gauge,
  Layers3,
  Workflow,
  ShieldCheck,
  Dumbbell,
  Footprints,
  Github,
  Instagram,
  Lightbulb,
  Mail,
  Menu,
  Moon,
  Monitor,
  Phone,
  Rocket,
  Sun,
  Target,
  Terminal,
  X,
} from 'lucide-react';
import type { Project } from './types';
import { getProjects } from './lib/projects';
import './styles.css';
import './live-preview.css';
import './about-life.css';

type Theme = 'system' | 'light' | 'dark';
type PortfolioProject = Project & {
  previewMode?: 'iframe' | 'image';
};

const INSTAGRAM_URL = 'https://www.instagram.com/sabirkhan.in/';
const GITHUB_URL = 'https://github.com/sabirkhan97';
const EMAIL = 'khansabir5400@gmail.com';
const PHONE = '+919289377069';

const personalCards = [
  {
    icon: Dumbbell,
    title: 'Fitness & strength',
    text: 'Gym training, strength work and bodybuilding keep me focused on consistency. I like tracking progress and learning how training, nutrition and recovery fit together.',
    detail: 'TRAINING · STRENGTH · CONSISTENCY',
  },
  {
    icon: Footprints,
    title: 'Running & movement',
    text: 'Morning runs and stadium workouts give me time to reset, build endurance and challenge myself outside my work routine.',
    detail: 'RUNNING · ENDURANCE · ROUTINE',
  },
  {
    icon: Lightbulb,
    title: 'Learning & communication',
    text: 'I make time to improve my spoken English, meeting communication and problem-solving, alongside learning new technologies.',
    detail: 'ENGLISH · COMMUNICATION · LEARNING',
  },
];

const goals = [
  'Become stronger at taking a product from idea to deployment.',
  'Build useful software products of my own.',
  'Grow into greater technical ownership and engineering leadership.',
  'Keep improving communication, confidence and problem-solving.',
  'Maintain a disciplined, balanced life beyond the screen.',
];

function ProjectPreview({ project }: { project: PortfolioProject }) {
  const [scale, setScale] = useState(0.3);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(project.previewMode === 'image');
  const previewRef = useRef<HTMLAnchorElement>(null);
  const showImage = project.previewMode === 'image';

  useEffect(() => {
    const element = previewRef.current;
    if (!element || showImage) return;

    const updateScale = () => setScale(element.clientWidth / 1440);
    updateScale();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }

    const observer = new ResizeObserver(updateScale);
    observer.observe(element);
    return () => observer.disconnect();
  }, [showImage]);

  useEffect(() => {
    const element = previewRef.current;
    if (!element || showImage || shouldLoad) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [showImage, shouldLoad]);

  return (
    <a
      ref={previewRef}
      className="project-image live-preview"
      href={project.link}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.name} website in a new tab`}
    >
      {showImage ? (
        <img
          className="live-preview-image"
          src={project.image}
          alt={`${project.name} project preview`}
          loading="lazy"
        />
      ) : (
        <>
          {(!shouldLoad || !isLoaded) && (
            <div className="preview-skeleton">
              <div className="skeleton-shimmer" />
              <span>{shouldLoad ? 'Loading website preview…' : 'Preview loads as you scroll'}</span>
            </div>
          )}

          {shouldLoad && (
            <iframe
              className={`live-preview-frame ${isLoaded ? 'preview-loaded' : 'preview-loading'}`}
              src={project.link}
              title={`${project.name} live website preview`}
              loading="lazy"
              tabIndex={-1}
              aria-hidden="true"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ transform: `scale(${scale})` }}
              onLoad={() => setIsLoaded(true)}
            />
          )}
        </>
      )}

      <span className="live-preview-label">
        {showImage ? 'PROJECT PREVIEW' : 'LIVE WEBSITE PREVIEW'}
      </span>
      <span className="project-open" aria-hidden="true">
        <ArrowUpRight size={19} />
      </span>
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="hero-socials" aria-label="Social and contact links">
      <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
        <Github size={18} />
      </a>
      <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
        <Instagram size={18} />
      </a>
      <a href={`mailto:${EMAIL}`} aria-label="Email" title="Email">
        <Mail size={18} />
      </a>
      <a href={`tel:${PHONE}`} aria-label="Phone" title="Phone">
        <Phone size={17} />
      </a>
    </div>
  );
}

export default function App() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('sabir-portfolio-theme');
      return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'system';
    } catch {
      return 'system';
    }
  });

  useEffect(() => {
    let active = true;
    getProjects()
      .then((items) => {
        if (active) setProjects(items as PortfolioProject[]);
      })
      .catch(() => {
        if (active) setProjects([]);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const resolvedTheme = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme;
      document.documentElement.dataset.theme = resolvedTheme;
      document.documentElement.style.colorScheme = resolvedTheme;
    };

    applyTheme();
    media.addEventListener?.('change', applyTheme);
    return () => media.removeEventListener?.('change', applyTheme);
  }, [theme]);

  const changeTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);
    try {
      if (nextTheme === 'system') {
        localStorage.removeItem('sabir-portfolio-theme');
      } else {
        localStorage.setItem('sabir-portfolio-theme', nextTheme);
      }
    } catch {
      // Keep the selected theme active for this session if storage is unavailable.
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio" id="top">
      <header className="header">
        <a className="brand" href="#top" onClick={closeMenu}>
          Sabir<span>.</span>
        </a>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Journey</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
          <a href="#building" onClick={closeMenu}>Now building</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#life" onClick={closeMenu}>Beyond work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <div className="theme-switch" role="group" aria-label="Choose colour theme">
            <button
              type="button"
              className={theme === 'system' ? 'theme-option active' : 'theme-option'}
              onClick={() => changeTheme('system')}
              aria-label="Use system theme"
              aria-pressed={theme === 'system'}
              title="System"
            >
              <Monitor size={15} />
            </button>
            <button
              type="button"
              className={theme === 'light' ? 'theme-option active' : 'theme-option'}
              onClick={() => changeTheme('light')}
              aria-label="Use light theme"
              aria-pressed={theme === 'light'}
              title="Light"
            >
              <Sun size={15} />
            </button>
            <button
              type="button"
              className={theme === 'dark' ? 'theme-option active' : 'theme-option'}
              onClick={() => changeTheme('dark')}
              aria-label="Use dark theme"
              aria-pressed={theme === 'dark'}
              title="Dark"
            >
              <Moon size={15} />
            </button>
          </div>
          <a className="header-contact" href={`mailto:${EMAIL}`}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-container">
          <div className="hero-copy">
            <p className="hello">Hello, I'm</p>
            <h1>Sabir Khan<span>.</span></h1>
            <h2>Software Engineer</h2>
            <p className="hero-description">
              I care about building useful things, growing as an engineer, and making
              steady progress in life — both on and off the screen.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowRight size={16} />
              </a>
              <a className="button button-text" href="#life">
                More about me <ArrowDown size={15} />
              </a>
            </div>
            <SocialLinks />
          </div>

          <div className="hero-art" aria-label="Sabir Khan SK monogram">
            <div className="art-topline">
              <span>PERSONAL PORTFOLIO</span>
              <span>WORK · LIFE · GROWTH</span>
            </div>
            <div className="monogram-card">
              <div className="monogram-grid" />
              <span className="monogram">SK<span>.</span></span>
              <span className="monogram-caption">SOFTWARE ENGINEER</span>
            </div>
            <div className="art-bottomline">
              <span>CURIOUS BY NATURE</span>
              <span>ALWAYS IN PROGRESS <Activity size={13} /></span>
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-container strip-inner">
            <span className="strip-label">A LITTLE ABOUT ME</span>
            <p>Engineering is my work. Curiosity, movement and growth are part of my life.</p>
          </div>
        </section>

        <section className="section-container content-section" id="about">
          <div className="section-heading">
            <span>01</span>
            <h2>The person behind the work</h2>
          </div>

          <div className="personal-about-layout">
            <div className="personal-about-lead">
              <p className="section-kicker">A BIT OF MY STORY</p>
              <h3>I like to understand how things work — then make them <em>work better.</em></h3>
            </div>
            <div className="personal-about-copy">
              <p>
                I'm Sabir Khan, a Software Engineer currently working at{' '}
                <a href="https://clareit.com" target="_blank" rel="noreferrer">ClareIT</a>.
                I've worked across a range of projects and contributed to building
                multiple services in my professional role. I enjoy understanding the
                real requirement, shaping a sound solution and turning ideas into
                practical, dependable software.
              </p>
              <p>
                I've also worked on products for{' '}
                <a href="https://codecompass.in" target="_blank" rel="noreferrer">CodeCompass</a>.
                That experience gave me another opportunity to contribute to real products
                and turn requirements into useful software.
              </p>
              <p>
                Outside engineering, fitness, running and personal development keep me
                grounded. I value discipline, curiosity and the feeling of getting a
                little better through consistent effort.
              </p>
            </div>
          </div>

          <div className="about-facts-grid">
            <article className="about-fact">
              <span className="about-fact-icon"><BriefcaseBusiness size={19} /></span>
              <span className="about-fact-label">WHAT I DO</span>
              <h4>Software Engineer</h4>
              <p>Currently working at ClareIT.</p>
            </article>
            <article className="about-fact">
              <span className="about-fact-icon"><Boxes size={19} /></span>
              <span className="about-fact-label">PRODUCT EXPERIENCE</span>
              <h4>CodeCompass</h4>
              <p>Worked on products at CodeCompass.</p>
            </article>
            <article className="about-fact">
              <span className="about-fact-icon"><Rocket size={19} /></span>
              <span className="about-fact-label">WHAT DRIVES ME</span>
              <h4>Build & improve</h4>
              <p>Useful products, better systems and steady growth.</p>
            </article>
          </div>
        </section>

        <section className="section-container content-section experience-section" id="experience">
          <div className="section-heading">
            <span>02</span>
            <h2>Professional journey</h2>
          </div>

          <article className="experience-card">
            <div className="experience-date">PRODUCT WORK</div>
            <div className="experience-main">
              <h3>Product Development</h3>
              <a href="https://codecompass.in" target="_blank" rel="noreferrer" className="company-link">
                CodeCompass <ArrowUpRight size={14} />
              </a>
              <p>
                Worked on CodeCompass products, contributing to their development and helping turn
                product requirements into working software.
              </p>
            </div>
            <span className="experience-mark">01</span>
          </article>

          <article className="experience-card">
            <div className="experience-date">CURRENT</div>
            <div className="experience-main">
              <h3>Software Engineer</h3>
              <a href="https://clareit.com" target="_blank" rel="noreferrer" className="company-link">
                ClareIT <ArrowUpRight size={14} />
              </a>
              <p>
                I've worked on multiple projects and helped build and deliver services.
                My focus is on thoughtful architecture, high code standards, performance
                optimisation and solutions that remain reliable and maintainable as they grow.
              </p>
            </div>
            <span className="experience-mark">02</span>
          </article>

          <div className="journey-note">
            <span className="journey-note-icon"><Terminal size={18} /></span>
            <p>
              I enjoy learning beyond my immediate tasks — exploring architecture,
              APIs, deployment workflows and the decisions that make software easier
              to maintain.
            </p>
          </div>
        </section>

        <section className="section-container content-section engineering-section" id="approach">
          <div className="section-heading">
            <span>03</span>
            <h2>How I approach engineering</h2>
          </div>

          <div className="engineering-intro">
            <p className="section-kicker">MORE THAN A TECHNOLOGY LIST</p>
            <h3>I focus on building software that is <em>well thought out, well built and built to last.</em></h3>
            <p className="engineering-summary">
              I enjoy taking a project from an initial idea to a dependable solution.
              That means understanding the problem, making sensible architectural
              decisions, writing clean code and refining the result for real-world use.
            </p>
          </div>

          <div className="engineering-capabilities">
            <article className="engineering-card">
              <span className="engineering-icon"><Layers3 size={21} /></span>
              <span className="engineering-index">01 / STRUCTURE</span>
              <h3>Architecture & system thinking</h3>
              <p>
                I think about how the parts fit together: responsibilities, service
                boundaries, data flow and how a solution can evolve without unnecessary complexity.
              </p>
            </article>

            <article className="engineering-card">
              <span className="engineering-icon"><Boxes size={21} /></span>
              <span className="engineering-index">02 / DELIVERY</span>
              <h3>Projects & services</h3>
              <p>
                I've worked across a range of projects and built multiple services
                in my professional role, turning requirements and ideas into working software.
              </p>
            </article>

            <article className="engineering-card">
              <span className="engineering-icon"><ShieldCheck size={21} /></span>
              <span className="engineering-index">03 / QUALITY</span>
              <h3>Clean code & strong standards</h3>
              <p>
                I value readable, consistent and maintainable code, clear patterns
                and a structure that other people can understand, extend and support.
              </p>
            </article>

            <article className="engineering-card">
              <span className="engineering-icon"><Gauge size={21} /></span>
              <span className="engineering-index">04 / PERFORMANCE</span>
              <h3>Optimization & reliability</h3>
              <p>
                I pay attention to bottlenecks, efficiency and reliability, improving
                the parts that matter without making the system harder to maintain.
              </p>
            </article>
          </div>

          <div className="engineering-process">
            <div className="engineering-process-heading">
              <span className="engineering-icon"><Workflow size={20} /></span>
              <div>
                <p className="section-kicker">MY WORKING PRINCIPLE</p>
                <h3>Start with the problem. Finish with a solution.</h3>
              </div>
            </div>
            <div className="engineering-steps">
              <div><span>01</span><strong>Understand</strong><p>Clarify the need and constraints.</p></div>
              <div><span>02</span><strong>Design</strong><p>Choose a structure that makes sense.</p></div>
              <div><span>03</span><strong>Build</strong><p>Implement with care and consistency.</p></div>
              <div><span>04</span><strong>Refine</strong><p>Improve quality, speed and reliability.</p></div>
            </div>
          </div>

          <p className="engineering-signoff">
            Bring me a problem or a product idea. I enjoy figuring out the right way
            to build it — and doing the work to bring it to life.
          </p>
        </section>

        <section className="section-container content-section current-build-section" id="building">
          <div className="section-heading">
            <span>04</span>
            <h2>What I'm building now</h2>
          </div>

          <article className="current-build-card">
            <div className="current-build-visual" aria-hidden="true">
              <div className="build-orbit build-orbit-one" />
              <div className="build-orbit build-orbit-two" />
              <div className="build-icon"><Dumbbell size={34} strokeWidth={1.6} /></div>
              <span className="build-visual-caption">TRAIN WITH A PLAN</span>
            </div>

            <div className="current-build-copy">
              <div className="current-build-topline">
                <span className="section-kicker">PERSONAL PROJECT · FITNESS</span>
                <span className="build-status"><span /> IN DEVELOPMENT</span>
              </div>
              <h3>FitForge<span>.</span></h3>
              <p className="current-build-lead">
                Exercise plans should fit real life — not just look good on paper.
              </p>
              <p>
                I'm building FitForge to help people at the intermediate level get
                realistic, practical exercise plans they can actually follow. The
                goal is simple: make workout planning more useful and approachable
                for people who want structure without unrealistic routines.
              </p>
              <a className="build-link" href="https://fitorge.vercel.app/" target="_blank" rel="noreferrer">
                Explore FitForge <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
          <p className="current-build-footnote">
            Still in progress. I'm building, testing and improving it with the goal
            of making something genuinely helpful.
          </p>
        </section>

        <section className="section-container content-section" id="projects">
          <div className="section-heading">
            <span>05</span>
            <h2>Selected projects</h2>
          </div>
          <div className="projects-intro">
            <p>A selection of projects I've worked on.</p>
            <span>{String(projects.length).padStart(2, '0')} PROJECTS</span>
          </div>

          {projects.length ? (
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.id}>
                  <ProjectPreview project={project} />
                  <div className="project-meta">
                    <span>PROJECT {String(index + 1).padStart(2, '0')}</span>
                    <span>{project.tags?.slice(0, 2).join(' · ')}</span>
                  </div>
                  <div className="project-title-row">
                    <h3>{project.name}</h3>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name}`}
                    >
                      <ArrowUpRight size={19} />
                    </a>
                  </div>
                  <p>{project.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-projects">Projects will appear here soon.</p>
          )}
        </section>

        <section className="life-section" id="life">
          <div className="section-container life-inner">
            <div className="section-heading">
              <span>06</span>
              <h2>Beyond the screen</h2>
            </div>
            <div className="life-intro">
              <div>
                <p className="section-kicker">LIFE OUTSIDE WORK</p>
                <h3>Growth doesn't stop when I close my laptop.</h3>
              </div>
              <p>
                My personal routines matter to me. Training, running and learning
                help me build the same patience and consistency I bring to engineering.
              </p>
            </div>

            <div className="personal-cards-grid">
              {personalCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article className="personal-card" key={card.title}>
                    <span className="personal-card-icon"><Icon size={21} /></span>
                    <p className="personal-card-detail">{card.detail}</p>
                    <h4>{card.title}</h4>
                    <p className="personal-card-text">{card.text}</p>
                  </article>
                );
              })}
            </div>

            <div className="mindset-grid">
              <article className="mindset-card">
                <p className="section-kicker">MY MINDSET</p>
                <h3>Small steps. Honest effort. Consistent progress.</h3>
                <p>
                  Whether I'm solving a technical problem, learning a new concept
                  or working through a training session, I believe in showing up,
                  paying attention and improving one step at a time.
                </p>
              </article>

              <article className="goals-card">
                <p className="section-kicker">WHAT I'M WORKING TOWARDS</p>
                <div className="goals-list">
                  {goals.map((goal) => (
                    <div className="goal-item" key={goal}>
                      <span><Target size={15} /></span>
                      <p>{goal}</p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-container contact-inner">
            <div className="section-heading">
              <span>07</span>
              <h2>Let's connect</h2>
            </div>
            <div className="contact-grid">
              <div>
                <p className="contact-eyebrow">WORK, IDEAS OR JUST A GOOD CONVERSATION</p>
                <h3>I'm always open to <em>connecting.</em></h3>
                <p className="contact-copy">
                  Reach out about software, collaboration, opportunities, fitness
                  or anything interesting we're both learning.
                </p>
              </div>
              <div className="contact-details">
                <a className="email-link" href={`mailto:${EMAIL}`}>
                  {EMAIL} <ArrowUpRight size={18} />
                </a>
                <a href={`tel:${PHONE}`}><Phone size={16} /> 9289377069</a>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub <ArrowUpRight size={14} />
                </a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                  <Instagram size={16} /> Instagram @sabirkhan.in <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-container">
        <a className="brand" href="#top">Sabir<span>.</span></a>
        <span>© {new Date().getFullYear()} SABIR KHAN. ALL RIGHTS RESERVED.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
