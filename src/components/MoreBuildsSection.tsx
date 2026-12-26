import { COMPACT_BUILDS, type CompactBuild } from '../data/portfolioData';

interface MoreBuildsSectionProps {
  onSelectBuild: (build: CompactBuild) => void;
}

export function MoreBuildsSection({ onSelectBuild }: MoreBuildsSectionProps) {
  const getTagColor = (tone: CompactBuild['tagTone']) => {
    switch (tone) {
      case 'cyan':
        return 'text-cyan-400';
      case 'rose':
        return 'text-[#f43f5e]';
      case 'emerald':
        return 'text-emerald-400';
      default:
        return 'text-[#8b5cf6]';
    }
  };

  return (
    <section id="builds" className="py-20 border-b border-[#232038]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-xs text-[#8b5cf6] tracking-widest uppercase mb-2">
          // 04. more builds
        </div>
        <h2 className="text-3xl font-bold text-white mb-8">
          Compact Hardware &amp; Security Repositories
        </h2>

        <div className="divide-y divide-[#232038]/60 border-y border-[#232038]/60 font-mono text-xs">
          {COMPACT_BUILDS.map((build) => (
            <div
              key={build.id}
              onClick={() => onSelectBuild(build)}
              className="py-4.5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-[#100e18]/60 px-3 transition-colors cursor-pointer group"
            >
              <div className="flex items-center space-x-4">
                <span className="text-[#f43f5e] tabular-nums">{build.index}</span>
                <div>
                  <span className="text-sm font-semibold text-white group-hover:text-[#8b5cf6] transition-colors">
                    {build.title}
                  </span>
                  <p className="text-slate-400 font-sans text-xs mt-0.5">{build.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-slate-500 pl-8 md:pl-0">
                <span className="text-slate-400">{build.stack}</span>
                <button
                  type="button"
                  aria-label={`View specs for ${build.title}`}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectBuild(build);
                  }}
                  className="text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8b5cf6] rounded"
                >
                  Specs
                </button>
                {build.href ? (
                  <a
                    href={build.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`${getTagColor(build.tagTone)} hover:underline whitespace-nowrap`}
                  >
                    {build.tagLabel}
                  </a>
                ) : (
                  <span className={getTagColor(build.tagTone)}>{build.tagLabel}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
