
import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Mail,
  Menu, Moon, Monitor, Phone, Sun, X
} from 'lucide-react';
import type { Project } from './types';
import { getProjects } from './lib/projects';
import './styles.css';
import './live-preview.css';

type Theme = 'system' | 'light' | 'dark';

type PortfolioProject = Project & {
  previewMode?: 'iframe' | 'image';
};

// Live website preview with existing project image fallback


function ProjectPreview({ project }: { project: PortfolioProject }) {
  const [scale, setScale] = useState(0.3);
  const [isLoaded, setIsLoaded] = useState(false);
  const previewRef = useRef<HTMLAnchorElement>(null);

  const showImage = project.previewMode === 'image';

  useEffect(() => {
    const element = previewRef.current;
    if (!element || showImage) return;

    const updateScale = () => {
      setScale(element.clientWidth / 1440);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(element);

    return () => observer.disconnect();
  }, [showImage]);

  return (
    <a
      ref={previewRef}
      className="project-image live-preview"
      href={project.link}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.name}`}
    >
      {showImage ? (
        <img
          className="live-preview-image"
          src={project.image}
          alt={project.name}
          loading="lazy"
        />
      ) : (
        <>
          {!isLoaded && (
            <div className="preview-skeleton">
              <div className="skeleton-shimmer" />
              <span>Loading website preview...</span>
            </div>
          )}

          <iframe
            className={`live-preview-frame ${isLoaded ? 'preview-loaded' : 'preview-loading'}`}
            src={project.link}
            title={`${project.name} website preview`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ transform: `scale(${scale})` }}
            onLoad={() => setIsLoaded(true)}
          />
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



export default function App() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('sabir-portfolio-theme');

    return savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : 'system';
  });

  useEffect(() => {
    let active = true;

    getProjects()
      .then((items) => {
        if (active) {
          setProjects(items as PortfolioProject[]);
        }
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
      const resolvedTheme =
        theme === 'system'
          ? media.matches ? 'dark' : 'light'
          : theme;

      document.documentElement.dataset.theme = resolvedTheme;
      document.documentElement.style.colorScheme = resolvedTheme;
    };

    applyTheme();
    media.addEventListener?.('change', applyTheme);

    return () => media.removeEventListener?.('change', applyTheme);
  }, [theme]);

  const changeTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);

    if (nextTheme === 'system') {
      localStorage.removeItem('sabir-portfolio-theme');
    } else {
      localStorage.setItem('sabir-portfolio-theme', nextTheme);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio" id="top">

      {/* HEADER */}
      <header className="header">
        <a className="brand" href="#top" onClick={closeMenu}>
          Sabir<span>.</span>
        </a>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? 'navigation open' : 'navigation'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <div className="theme-switch" role="group" aria-label="Choose color theme">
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

          <a className="header-contact" href="mailto:khansabir5400@gmail.com">
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main>

        {/* HERO */}
        <section className="hero section-container">
          <div className="hero-copy">
            <div className="availability">
              <span /> Available for opportunities
            </div>

            <p className="hello">Hello, I'm</p>
            <h1>Sabir Khan<span>.</span></h1>
            <h2>Software Engineer</h2>

            <p className="hero-description">
              I build thoughtful digital experiences with a focus on
              clarity, usability, and reliable solutions.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore projects <ArrowRight size={16} />
              </a>

              <a className="button button-text" href="#contact">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/sabirkhan97" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="mailto:khansabir5400@gmail.com" aria-label="Email">
                <Mail size={18} />
              </a>
              <a href="tel:+919289377069" aria-label="Phone">
                <Phone size={17} />
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Sabir Khan monogram">
            <div className="art-topline">
              <span>PORTFOLIO / 2026</span>
              <span>01 — 04</span>
            </div>

            <div className="monogram-card">
              <div className="monogram-grid" />
              <span className="monogram">SK<span>.</span></span>
              <span className="monogram-caption">SOFTWARE ENGINEER</span>
            </div>

            <div className="art-bottomline">
              <span>BASED IN INDIA</span>
              <span>SCROLL TO EXPLORE <ArrowDown size={13} /></span>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="intro-strip">
          <div className="section-container strip-inner">
            <span className="strip-label">A LITTLE ABOUT ME</span>
            <p>Curious by nature. Focused on building useful things.</p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section-container content-section" id="about">
          <div className="section-heading">
            <span>01</span>
            <h2>About me</h2>
          </div>

          <div className="about-grid">
            <h3>Good work starts with <em>good thinking.</em></h3>

            <div className="about-copy">
              <p>
                I'm Sabir Khan, a Software Engineer currently working at{' '}
                <a href="https://clareit.com" target="_blank" rel="noreferrer">
                  Clareit
                </a>.
              </p>

              <p>
                I enjoy understanding problems, shaping clear solutions,
                and creating digital experiences that feel simple and work reliably.
              </p>

              <p>
                I'm always learning, improving my approach, and looking
                for opportunities to contribute to meaningful work.
              </p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          className="section-container content-section experience-section"
          id="experience"
        >
          <div className="section-heading">
            <span>02</span>
            <h2>Experience</h2>
          </div>

          <article className="experience-card">
            <div className="experience-date">CURRENT</div>

            <div className="experience-main">
              <h3>Software Engineer</h3>

              <a
                href="https://clareit.com"
                target="_blank"
                rel="noreferrer"
                className="company-link"
              >
                Clareit <ArrowUpRight size={14} />
              </a>

              <p>
                Contributing to software development and building practical
                solutions as part of the team.
              </p>
            </div>

            <span className="experience-mark">01</span>
          </article>
        </section>

        {/* PROJECTS */}
        <section className="section-container content-section" id="projects">
          <div className="section-heading">
            <span>03</span>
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
                    <span>
                      PROJECT {String(index + 1).padStart(2, '0')}
                    </span>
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

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="section-container contact-inner">
            <div className="section-heading">
              <span>04</span>
              <h2>Contact</h2>
            </div>

            <div className="contact-grid">
              <div>
                <p className="contact-eyebrow">HAVE A PROJECT IN MIND?</p>
                <h3>Let's make something <em>meaningful.</em></h3>
                <p className="contact-copy">
                  I'm open to conversations, collaborations, and new opportunities.
                </p>
              </div>

              <div className="contact-details">
                <a className="email-link" href="mailto:khansabir5400@gmail.com">
                  khansabir5400@gmail.com <ArrowUpRight size={18} />
                </a>

                <a href="tel:+919289377069">
                  <Phone size={16} /> 9289377069
                </a>

                <a href="https://github.com/sabirkhan97" target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-container">
        <a className="brand" href="#top">Sabir<span>.</span></a>
        <span>© {new Date().getFullYear()} SABIR KHAN. ALL RIGHTS RESERVED.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
