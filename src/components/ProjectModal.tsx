import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { CompactBuild, FeaturedProject } from '../data/portfolioData';

export type InspectableItem =
  | { kind: 'project'; data: FeaturedProject }
  | { kind: 'build'; data: CompactBuild };

interface ProjectModalProps {
  item: InspectableItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = item !== null;

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    dialog.showModal();

    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  if (!item) return null;

  const isProject = item.kind === 'project';
  const title = item.data.title;
  const code = isProject ? item.data.code : `BUILD_${item.data.index} // REPO`;
  const overview = item.data.details.overview;
  const architecture = item.data.details.architecture;
  const specs = item.data.details.specs;
  const externalHref = isProject ? item.data.linkHref : item.data.href;
  const tags = isProject ? item.data.tags : item.data.stack.split(' / ');

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none open:flex items-center justify-center p-4 bg-transparent text-slate-300 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#100e18] border border-[#3b3558] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232038] bg-[#13111f]">
          <div className="font-mono text-xs text-[#8b5cf6]">{code}</div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close technical dossier"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#232038]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#8b5cf6]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-6 max-h-[80vh] overflow-y-auto">
          <div>
            <h3 id="project-modal-title" className="text-2xl font-bold text-white">
              {title}
            </h3>
            <p className="text-slate-300 text-sm mt-3 leading-relaxed">{overview}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {specs.map((spec) => (
              <div
                key={spec.key}
                className="p-3 rounded-lg bg-[#13111f] border border-[#232038] font-mono text-xs"
              >
                <span className="block text-[10px] text-slate-500 uppercase">{spec.key}</span>
                <span className="text-slate-200 font-medium mt-0.5 block">{spec.value}</span>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3">
              Architecture &amp; Execution Notes
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {architecture.map((line) => (
                <li key={line} className="flex items-start space-x-2.5">
                  <span className="font-mono text-[#8b5cf6] mt-0.5">›</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {isProject && (
            <div className="p-3.5 rounded-lg bg-[#07060b] border border-[#232038] font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-semibold">Outcome: </span>
              {item.data.details.impact}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#232038]">
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded bg-[#13111f] text-slate-300 border border-[#232038]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {isProject && item.data.demoHref && (
              <a
                href={item.data.demoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded border border-[#8b5cf6] text-slate-100 font-mono text-xs font-semibold"
              >
                Try live demo
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {externalHref && (
              <a
                href={externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 rounded bg-[#8b5cf6] hover:bg-[#8b5cf6]/90 text-white font-mono text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>Open Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
