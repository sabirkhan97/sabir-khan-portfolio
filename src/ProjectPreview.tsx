import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from './types';

export type PortfolioProject = Project & {
  previewMode?: 'iframe' | 'image';
};

type PreviewState = 'idle' | 'loading' | 'live' | 'fallback';

const DESKTOP_WIDTH = 1440;
const LOAD_TIMEOUT_MS = 9000;

function getHost(link: string) {
  try {
    return new URL(link).hostname.replace(/^www\./, '');
  } catch {
    return link;
  }
}

/**
 * Live website preview.
 * - Lazy: the iframe only mounts once the card nears the viewport.
 * - Sharp: renders the site at 1440px and scales it to fit the card.
 * - Safe: falls back to the project image if the site is slow, or
 *   if previewMode === 'image'.
 */
export function ProjectPreview({ project }: { project: PortfolioProject }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const forceImage = project.previewMode === 'image' || !project.link;
  const [state, setState] = useState<PreviewState>(forceImage ? 'fallback' : 'idle');
  const [scale, setScale] = useState(0.3);
  const [frameHeight, setFrameHeight] = useState(900);

  // Mount the iframe only when the card is close to the viewport.
  useEffect(() => {
    if (forceImage || state !== 'idle') return;
    const el = linkRef.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setState('loading');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('loading');
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [forceImage, state]);

  // Keep the scaled iframe matched to the viewport size.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || forceImage) return;

    const update = () => {
      const s = el.clientWidth / DESKTOP_WIDTH;
      if (!s) return;
      setScale(s);
      setFrameHeight(Math.ceil(el.clientHeight / s));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [forceImage]);

  // Give up gracefully if the site never finishes loading.
  useEffect(() => {
    if (state !== 'loading') return;
    const t = window.setTimeout(() => setState('fallback'), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(t);
  }, [state]);

  const isLive = state === 'live';
  const showSkeleton = state === 'idle' || state === 'loading';
  const statusLabel = isLive ? 'Live' : state === 'fallback' ? 'Preview' : 'Loading';
  const statusKey = isLive ? 'live' : state === 'fallback' ? 'static' : 'loading';

  return (
    <a
      ref={linkRef}
      className="project-image live-preview"
      href={project.link}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.name}`}
    >
      <div className="lp-chrome" aria-hidden="true">
        <span className="lp-dots">
          <i /><i /><i />
        </span>
        <span className="lp-url">{getHost(project.link)}</span>
        <span className="lp-status" data-state={statusKey}>{statusLabel}</span>
      </div>

      <div className="lp-viewport" ref={viewportRef} data-state={isLive ? 'live' : state}>
        {project.image && (
          <img
            className="live-preview-image"
            src={project.image}
            alt={project.name}
            loading="lazy"
          />
        )}

        {!forceImage && (state === 'loading' || state === 'live') && (
          <iframe
            className={`live-preview-frame ${isLive ? 'preview-loaded' : 'preview-loading'}`}
            src={project.link}
            title={`${project.name} website preview`}
            tabIndex={-1}
            aria-hidden="true"
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ height: frameHeight, transform: `scale(${scale})` }}
            onLoad={() => setState('live')}
          />
        )}

        <div
          className="preview-skeleton"
          data-hidden={!showSkeleton || !!project.image}
          aria-hidden="true"
        >
          <div className="skeleton-shimmer" />
          <div className="lp-spinner" />
          <span>Loading preview</span>
        </div>
      </div>

      <div className="lp-overlay" aria-hidden="true" />

      <span className="live-preview-label">
        {isLive ? 'LIVE WEBSITE' : 'PROJECT PREVIEW'}
      </span>

      <span className="project-open" aria-hidden="true">
        <ArrowUpRight size={19} />
      </span>
    </a>
  );
}

export default ProjectPreview;