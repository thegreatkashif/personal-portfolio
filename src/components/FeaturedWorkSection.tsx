import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  type FeaturedProject,
  type ProjectCategory,
} from '../data/portfolioData';

interface FeaturedWorkSectionProps {
  onSelectProject: (project: FeaturedProject) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'embedded', label: 'Embedded & Silicon' },
  { id: 'infrastructure', label: 'Infra, AI & Tools' },
];

export function FeaturedWorkSection({ onSelectProject }: FeaturedWorkSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === filter);

  const getColClass = (colSpan: FeaturedProject['colSpan']) => {
    if (filter !== 'all') {
      return colSpan === '12' ? 'lg:col-span-12' : 'lg:col-span-6';
    }
    switch (colSpan) {
      case '7':
        return 'lg:col-span-7';
      case '5':
        return 'lg:col-span-5';
      case '4':
        return 'lg:col-span-4';
      case '12':
        return 'lg:col-span-12';
    }
  };

  return (
    <section id="work" className="py-20 border-b border-[#232038]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-xs text-[#8b5cf6] tracking-widest uppercase mb-2">
              // 03. selected work
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Featured Engineering</h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <p className="font-mono text-xs text-slate-400">
              Bento archive of security frameworks, OSINT reconnaissance engines, flashed telecom
              silicon, and enterprise deployments.
            </p>
            <div
              role="tablist"
              aria-label="Filter projects by engineering domain"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#100e18] border border-[#232038]"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8b5cf6] ${
                      active
                        ? 'bg-[#8b5cf6] text-white font-medium'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {visibleProjects.map((project) => {
            if (project.isFullBanner) {
              return (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className={`${getColClass(project.colSpan)} rounded-2xl bg-[#100e18] border border-[#232038] p-7 glow-hover relative overflow-hidden cursor-pointer group`}
                >
                  <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#8b5cf6]/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
                    <div className="lg:col-span-8 space-y-3">
                      <div className="flex items-center space-x-2 text-xs font-mono">
                        <span className="px-2.5 py-0.5 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
                          {project.badge}
                        </span>
                        <span className="text-slate-500">{project.code}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-[#8b5cf6] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded bg-[#13111f] border border-[#232038] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4 flex flex-col justify-between h-full border-t lg:border-t-0 lg:border-l border-[#232038]/60 lg:pl-6 pt-4 lg:pt-0">
                      <div className="font-mono text-xs text-slate-400 space-y-1.5">
                        {project.telemetryRows?.map((row) => (
                          <div key={row.label} className="flex justify-between">
                            <span>{row.label}</span>
                            <span
                              className={
                                row.tone === 'emerald' ? 'text-emerald-400' : 'text-[#8b5cf6]'
                              }
                            >
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-6 flex flex-col gap-2">
                        {project.linkHref && (
                          <a
                            href={project.linkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded bg-[#13111f] border border-[#232038] hover:border-[#8b5cf6] text-xs font-mono text-slate-200 transition-colors"
                          >
                            <span>{project.linkLabel}</span>
                            <ArrowRight className="w-4 h-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          aria-label={`View specs for ${project.title}`}
                          aria-haspopup="dialog"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(project);
                          }}
                          className="w-full px-4 py-2.5 rounded bg-[#13111f] border border-[#232038] hover:border-[#8b5cf6] text-xs font-mono text-slate-200 focus-visible:outline-2 focus-visible:outline-[#8b5cf6]"
                        >
                          Specs
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            const isHeroPair = project.colSpan === '7' || project.colSpan === '5';

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className={`${getColClass(project.colSpan)} rounded-2xl bg-[#100e18] border border-[#232038] ${
                  isHeroPair ? 'p-7' : 'p-6'
                } flex flex-col justify-between glow-hover relative overflow-hidden group cursor-pointer`}
              >
                {project.colSpan === '7' && (
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#8b5cf6]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#8b5cf6]/20 transition-all" />
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    {isHeroPair ? (
                      <span
                        className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded border text-xs font-mono ${
                          project.badgeTone === 'rose'
                            ? 'bg-[#f43f5e]/10 text-[#f43f5e] border-[#f43f5e]/20'
                            : 'bg-[#8b5cf6]/10 text-[#8b5cf6] border-[#8b5cf6]/20'
                        }`}
                      >
                        {project.hasPulseDot && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-pulse" />
                        )}
                        <span>{project.badge}</span>
                      </span>
                    ) : (
                      <span
                        className={`text-xs font-mono ${
                          project.badgeTone === 'emerald'
                            ? 'text-emerald-400'
                            : project.badgeTone === 'rose'
                              ? 'text-[#f43f5e]'
                              : 'text-[#8b5cf6]'
                        }`}
                      >
                        {project.badge}
                      </span>
                    )}
                    <span className="font-mono text-xs text-slate-500">{project.code}</span>
                  </div>

                  <h3
                    className={`${
                      isHeroPair ? 'text-2xl' : 'text-xl'
                    } font-bold text-white group-hover:text-[#8b5cf6] transition-colors`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`text-slate-400 ${
                      isHeroPair ? 'text-sm mt-3' : 'text-xs sm:text-sm mt-2 font-light'
                    } leading-relaxed`}
                  >
                    {project.summary}
                  </p>

                  <div
                    className={`flex flex-wrap ${
                      isHeroPair ? 'gap-2 mt-5 text-xs' : 'gap-1.5 mt-4 text-[11px]'
                    } font-mono`}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`${
                          isHeroPair ? 'px-2 py-1' : 'px-2 py-0.5'
                        } rounded bg-[#13111f] text-slate-300 border border-[#232038]`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`relative z-10 flex items-center justify-between ${
                    isHeroPair ? 'pt-6 mt-6' : 'pt-4 mt-4'
                  } border-t border-[#232038]/60 font-mono text-xs`}
                >
                  <span className="text-slate-500">{project.footerCategory}</span>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.uptimeLabel && (
                      <span className="text-emerald-400">{project.uptimeLabel}</span>
                    )}
                    <button
                      type="button"
                      aria-label={`View specs for ${project.title}`}
                      aria-haspopup="dialog"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="text-slate-400 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#8b5cf6] rounded"
                    >
                      Specs
                    </button>
                    {project.linkHref && (
                      <a
                        href={project.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center space-x-1 hover:underline ${
                          project.linkTone === 'rose' ? 'text-[#f43f5e]' : 'text-[#8b5cf6]'
                        }`}
                      >
                        <span>{project.linkLabel}</span>
                        {!project.linkLabel?.includes('↗') && (
                          <ExternalLink className="w-3.5 h-3.5" />
                        )}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
