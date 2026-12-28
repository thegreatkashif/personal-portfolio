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
  {
    title: 'Repowise #7516', label: 'Merged contribution', icon: GitMerge,
    description: 'Fixed a bug that turned 50% test coverage into 100% when merging reports. Added tests for distinct and overlapping line sets.',
    links: [['Read the pull request', 'https://github.com/repowise-dev/repowise/pull/7516']],
  },
];

export function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="oss-title" className="scroll-mt-20 border-b border-[#232038] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="oss-title" className="text-white font-bold text-3xl sm:text-4xl tracking-tight mb-7">Open source</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map(({title, label, icon: Icon, description, links}) => (
            <article key={title} className="flex flex-col gap-4 rounded-xl border border-[#302949] bg-[#100e18] p-6">
              <div className="flex items-center gap-3 font-mono text-xs text-violet-300">
                <Icon size={20} aria-hidden="true" />{label}
              </div>
              <h3 className="text-xl font-bold text-white">{title}</h3>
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
