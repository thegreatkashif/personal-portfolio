import { FileText, Wifi, Mic, ArrowUpRight, GitMerge, ShieldCheck, Terminal } from 'lucide-react';

const projects = [
  {
    title: 'Helpmate', label: 'Flutter · Android & Windows', icon: FileText,
    description: 'Read English and Hindi documents offline. Scan a notice or open a PDF to highlight key lines on your device.',
    links: [['View on GitHub', 'https://github.com/thegreatkashif/helpmate']],
  },
  {
    title: 'netwhy', label: 'Go · CLI', icon: Wifi,
    description: 'Find out why your internet is down. Check DNS, IPv6 and captive portals, then get a likely cause in plain English.',
    links: [['View on GitHub', 'https://github.com/thegreatkashif/netwhy']],
  },
  {
    title: 'Wajeeha AI', label: 'Python · Linux', icon: Mic,
    description: 'Talk to a self-hosted assistant using push-to-talk or a wake word. Review shell commands before they run.',
    links: [['View on GitHub', 'https://github.com/thegreatkashif/wajeeha-ai']],
  },
  {
    title: 'PasteVeil', label: 'JavaScript · Offline', icon: ShieldCheck,
    description: 'Mask private details in prompts and logs. Repeated emails keep the same label so the conversation still makes sense.',
    links: [['Try the demo', 'https://thegreatkashif.github.io/pasteveil/'], ['Source', 'https://github.com/thegreatkashif/pasteveil']],
  },
  {
    title: 'envcontract', label: 'Python · CLI', icon: Terminal,
    description: 'Catch missing environment variables before deployment. The CLI reports missing names without printing secret values.',
    links: [['View on GitHub', 'https://github.com/thegreatkashif/envcontract']],
  },
];

// Only list contributions with a confirmed upstream merge.
const contributions = [
  {
    title: 'Python Typeshed #17303',
    description: 'Corrected the PyYAML Composer.compose_node type signature to match the implementation.',
    href: 'https://github.com/python/typeshed/pull/17303',
  },
  {
    title: 'Kwait #53',
    description: 'Prevented misleading Kubernetes readiness-gate diagnostics until native sidecars are ready.',
    href: 'https://github.com/avneetbansal-aws/kwait/pull/53',
  },
  {
    title: 'Repowise #7561',
    description: 'Added Markdown reference-link definitions to documentation drift checks and the document graph.',
    href: 'https://github.com/repowise-dev/repowise/pull/7561',
  },
  {
    title: 'Repowise #7516',
    description: 'Corrected merged coverage counts so disjoint reports with 50% coverage no longer report 100%.',
    href: 'https://github.com/repowise-dev/repowise/pull/7516',
  },
];

export function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="oss-title" className="scroll-mt-20 border-b border-[#232038] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="oss-title" className="text-white font-bold text-3xl sm:text-4xl tracking-tight mb-7">Open source</h2>
        <h3 className="mb-4 text-xl font-semibold text-white">Merged upstream contributions</h3>
        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          {contributions.map(({ title, description, href }) => (
            <article key={href} className="flex flex-col gap-3 rounded-xl border border-[#302949] bg-[#100e18] p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
                <GitMerge size={18} aria-hidden="true" /><span>Merged</span>
              </div>
              <h4 className="text-lg font-bold text-white">{title}</h4>
              <p className="grow text-sm leading-relaxed text-slate-300">{description}</p>
              <a href={href} className="inline-flex items-center gap-1 self-start py-2 text-sm text-violet-300 hover:underline focus-visible:outline-2 focus-visible:outline-violet-300">
                Read {title}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <h3 className="mb-4 text-xl font-semibold text-white">Personal open-source projects</h3>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map(({title, label, icon: Icon, description, links}) => (
            <article key={title} className="flex flex-col gap-4 rounded-xl border border-[#302949] bg-[#100e18] p-6">
              <div className="flex items-center gap-3 font-mono text-xs text-violet-300">
                <Icon size={20} aria-hidden="true" />{label}
              </div>
              <h4 className="text-xl font-bold text-white">{title}</h4>
              <p className="text-sm leading-relaxed text-slate-300 grow">{description}</p>
              <div className="flex flex-wrap gap-5">
                {links.map(([text, href]) => (
                  <a key={href} href={href} className="inline-flex items-center gap-1 py-2 text-sm text-violet-300 hover:underline">
                    {text}<ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
