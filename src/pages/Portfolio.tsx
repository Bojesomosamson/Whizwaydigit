import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from '../context/RouterContext';
import { projectsData, ExtendedProjectItem, getProjectBySlug } from '../data/projects';
import { ArrowRight, X, PhoneCall } from 'lucide-react';

type WorkFilter = 'all' | 'Client work' | 'Concept' | 'Audit';

export default function Portfolio() {
  const { state, navigate } = useRouter();
  const [activeFilter, setActiveFilter] = useState<WorkFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ExtendedProjectItem | null>(null);

  useEffect(() => {
    if (state.projectSlug) {
      const found = getProjectBySlug(state.projectSlug);
      if (found) setSelectedProject(found);
    }
  }, [state.projectSlug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filters: { label: string; value: WorkFilter }[] = [
    { label: `All (${projectsData.length})`, value: 'all' },
    {
      label: `Client work (${projectsData.filter((p) => p.projectStatus === 'Client work').length})`,
      value: 'Client work'
    },
    {
      label: `Concept (${projectsData.filter((p) => p.projectStatus === 'Concept').length})`,
      value: 'Concept'
    },
    {
      label: `Audit (${projectsData.filter((p) => p.projectStatus === 'Audit').length})`,
      value: 'Audit'
    }
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projectsData;
    return projectsData.filter((p) => p.projectStatus === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-[var(--bg-page)] text-[var(--text-primary)] py-14 sm:py-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#D4262C]">
            Shopify Portfolio
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            My Shopify stores, concepts, and audits
          </h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Every project below is marked clearly as Client work, Concept, or Audit so you always know what was built for a live store and what is a design or audit study.
          </p>
        </section>

        {/* Filter Segmented Control */}
        <div className="border-b border-[var(--border-subtle)] pb-5">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setActiveFilter(f.value)}
                className={`min-h-[40px] px-4 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === f.value
                    ? 'bg-[#D4262C] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer flex flex-col justify-between space-y-3"
            >
              <div className="aspect-video rounded-lg overflow-hidden bg-[#041A54] border border-white/15 group-hover:border-[#D4262C] transition-colors">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>

              <div className="pt-1 pb-3 border-b border-white/12 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-display font-extrabold text-2xl text-[#D4262C] tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-lg uppercase tracking-wide text-white truncate group-hover:text-[#9EC0FF] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#9EC0FF] truncate">
                      {project.projectStatus} · {project.platformBadge}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#D7E3FC] group-hover:text-[#D4262C] group-hover:translate-x-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="rounded-2xl bg-[#041A54] text-white border border-white/15 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display font-bold text-2xl sm:text-3xl">
              Want me to review your Shopify store?
            </h2>
            <p className="text-sm sm:text-base text-[#D7E3FC]">
              Book a free call and I will walk through practical layout, speed, and checkout improvements.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="min-h-[48px] px-6 py-3 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-lg flex items-center gap-2 shrink-0 whitespace-nowrap cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>Book a free call</span>
          </button>
        </section>
      </div>

      {/* Accessible Project Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border-subtle)] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="min-h-[44px] min-w-[44px] p-2 rounded-lg bg-[var(--bg-surface)] text-[var(--text-primary)] absolute top-4 right-4 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 pr-12">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[#D4262C]">
                  {selectedProject.projectStatus}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.client}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.industry}</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl">
                {selectedProject.title}
              </h2>
              {selectedProject.disclaimer && (
                <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-3">
                  {selectedProject.disclaimer}
                </p>
              )}
            </div>

            {selectedProject.imageUrl && (
              <div className="aspect-video rounded-lg overflow-hidden bg-[#02113B] border border-[var(--border-subtle)]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
                <span className="text-xs font-semibold text-[#D4262C]">Problem</span>
                <p className="text-sm text-[var(--text-secondary)]">{selectedProject.problem}</p>
              </div>
              <div className="p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
                <span className="text-xs font-semibold text-emerald-500">What I did</span>
                <p className="text-sm text-[var(--text-secondary)]">{selectedProject.whatIDid}</p>
              </div>
              <div className="p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  How I did it
                </span>
                <p className="text-sm text-[var(--text-secondary)]">{selectedProject.howIDidIt}</p>
              </div>
              <div className="p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-muted)]">Result</span>
                <p className="text-sm text-[var(--text-secondary)]">
                  {selectedProject.results?.[0] || 'Results not measured yet'}
                </p>
              </div>
            </div>

            {selectedProject.keyFeatures && selectedProject.keyFeatures.length > 0 && (
              <div className="p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
                <span className="text-xs font-semibold text-[var(--text-muted)] block">
                  Key fixes
                </span>
                <ul className="list-disc pl-5 space-y-1 text-sm text-[var(--text-secondary)]">
                  {selectedProject.keyFeatures.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            )}

            {selectedProject.technologies && (
              <p className="text-xs text-[var(--text-muted)]">
                <strong className="text-[var(--text-primary)]">Tools:</strong>{' '}
                {selectedProject.technologies.join(' · ')}
              </p>
            )}

            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-muted)]">
                Want help with a store like this?
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  navigate('/book');
                }}
                className="min-h-[44px] px-5 py-2.5 bg-[#D4262C] hover:bg-[#B81E24] text-white font-display font-bold text-sm rounded-lg cursor-pointer"
              >
                Book a free call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
