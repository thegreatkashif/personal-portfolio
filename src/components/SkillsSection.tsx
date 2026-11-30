import { SKILLS_MATRIX } from '../data/portfolioData';

export function SkillsSection() {
  const getDotClass = (tone: 'purple' | 'rose' | 'cyan' | 'emerald') => {
    switch (tone) {
      case 'rose':
        return 'bg-[#f43f5e]';
      case 'cyan':
        return 'bg-cyan-400';
      case 'emerald':
        return 'bg-emerald-400';
      default:
        return 'bg-[#8b5cf6]';
    }
  };

  return (
    <section id="skills" className="py-20 border-b border-[#232038]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-xs text-[#8b5cf6] tracking-widest uppercase mb-2">
          // 06. technical competencies
        </div>
        <h2 className="text-3xl font-bold text-white mb-12">Engineered Capabilities</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS_MATRIX.map((group) => (
            <div
              key={group.category}
              className="p-6 rounded-xl bg-[#100e18] border border-[#232038] glow-hover"
            >
              <h3 className="text-sm font-bold font-mono text-white mb-4 flex items-center space-x-2">
                <span className={`w-2 h-2 rounded-full ${getDotClass(group.dotTone)}`} />
                <span>{group.category}</span>
              </h3>

              <div className="space-y-2 font-mono text-xs text-slate-300">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="p-2 rounded bg-[#13111f]/60 border border-[#232038]/60"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
