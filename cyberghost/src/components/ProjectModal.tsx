import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, ProjectDetail } from '../data/siteData';

interface ProjectModalProps {
  projectSlug: string | null;
  onClose: () => void;
  onSelectProject: (slug: string) => void;
  onStartSimilar: (topic: string) => void;
}

const PROJECT_LIST: ProjectDetail[] = Object.values(PROJECTS);

export const ProjectModal: React.FC<ProjectModalProps> = ({
  projectSlug,
  onClose,
  onSelectProject,
  onStartSimilar,
}) => {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!projectSlug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      const idx = PROJECT_LIST.findIndex((p) => p.slug === projectSlug);
      if (e.key === 'ArrowRight' && idx >= 0) {
        onSelectProject(PROJECT_LIST[(idx + 1) % PROJECT_LIST.length].slug);
      }
      if (e.key === 'ArrowLeft' && idx >= 0) {
        onSelectProject(
          PROJECT_LIST[(idx - 1 + PROJECT_LIST.length) % PROJECT_LIST.length].slug
        );
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [projectSlug, onClose, onSelectProject]);

  if (!projectSlug) return null;
  const project = PROJECTS[projectSlug] || PROJECT_LIST[0];
  const currentIndex = PROJECT_LIST.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECT_LIST[(currentIndex - 1 + PROJECT_LIST.length) % PROJECT_LIST.length];
  const nextProject = PROJECT_LIST[(currentIndex + 1) % PROJECT_LIST.length];

  const scrollRail = (dir: number) => {
    railRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} showcase`}
      data-lenis-prevent
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 150,
        background: 'rgba(0,0,0,0.86)',
        backdropFilter: 'blur(18px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(1080px, 100%)',
          maxHeight: 'calc(100vh - 40px)',
          background: '#0b0b0b',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '28px',
          color: '#f4f4f2',
          overflowY: 'auto',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '18px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#FB2629',
              }}
            />
            <span style={{ fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.7 }}>
              {project.category}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => onSelectProject(prevProject.slug)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.14)',
                display: 'grid',
                placeItems: 'center',
                color: '#f4f4f2',
              }}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => onSelectProject(nextProject.slug)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.14)',
                display: 'grid',
                placeItems: 'center',
                color: '#f4f4f2',
              }}
            >
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              aria-label="Close project showcase"
              onClick={onClose}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.1)',
                display: 'grid',
                placeItems: 'center',
                color: '#f4f4f2',
                marginLeft: '4px',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Main project preview */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '28px',
            padding: '24px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              borderRadius: '18px',
              overflow: 'hidden',
              background: '#141414',
              border: '1px solid rgba(255,255,255,0.08)',
              aspectRatio: '16/10',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            {project.video ? (
              <video
                key={project.video}
                src={project.video}
                poster={project.image}
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <span
              style={{
                fontSize: '12px',
                color: 'rgba(244,244,242,0.52)',
                letterSpacing: '0.06em',
              }}
            >
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(PROJECT_LIST.length).padStart(2, '0')}
            </span>
            <h2
              style={{
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: 600,
                letterSpacing: '-0.04em',
                lineHeight: 1.05,
              }}
            >
              {project.title}
            </h2>
            <p style={{ fontSize: '14px', color: 'rgba(244,244,242,0.6)' }}>
              {project.subtitle}
            </p>
            <p
              style={{
                fontSize: '15.5px',
                lineHeight: 1.6,
                color: 'rgba(244,244,242,0.82)',
              }}
            >
              {project.description}
            </p>
            {project.note && (
              <p
                style={{
                  fontSize: '12px',
                  color: 'rgba(244,244,242,0.52)',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.05)',
                }}
              >
                {project.note}
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartSimilar(`Project inspired by ${project.title}`);
                }}
                style={{
                  height: '44px',
                  padding: '0 20px',
                  borderRadius: '14px',
                  background: '#f4f4f2',
                  color: '#0b0b0b',
                  fontWeight: 500,
                  fontSize: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                Start a similar project <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Project Showcase Rail */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            padding: '16px 24px 22px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '12px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'rgba(244,244,242,0.55)',
              }}
            >
              Browse All Selected Projects
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll projects left"
                style={{
                  padding: '4px 10px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.14)',
                  fontSize: '12px',
                }}
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll projects right"
                style={{
                  padding: '4px 10px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.14)',
                  fontSize: '12px',
                }}
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            style={{
              display: 'flex',
              gap: '12px',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              paddingBottom: '6px',
            }}
          >
            {PROJECT_LIST.map((p) => {
              const active = p.slug === project.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => onSelectProject(p.slug)}
                  style={{
                    flex: '0 0 156px',
                    scrollSnapAlign: 'start',
                    textAlign: 'left',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: active
                      ? '2px solid #FB2629'
                      : '1px solid rgba(255,255,255,0.1)',
                    background: '#141414',
                    padding: 0,
                    opacity: active ? 1 : 0.72,
                    transition: 'opacity 0.2s ease, transform 0.2s ease',
                  }}
                >
                  <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <p
                    style={{
                      padding: '8px 10px',
                      fontSize: '12px',
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {p.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
