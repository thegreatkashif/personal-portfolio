import { Code2, Cpu, Lock } from 'lucide-react';
import { EXPERTISE_PILLARS } from '../data/portfolioData';

export function ExpertiseSection() {
  const getStyles = (tone: 'purple' | 'rose' | 'cyan') => {
    switch (tone) {
      case 'rose':
        return {
          iconWrap: 'bg-[#f43f5e]/10 border-[#f43f5e]/30 text-[#f43f5e]',
          label: 'text-[#f43f5e]',
          chevron: 'text-[#f43f5e]',
        };
      case 'cyan':
        return {
          iconWrap: 'bg-cyan-400/10 border-cyan-400/30 text-cyan-400',
          label: 'text-cyan-400',
          chevron: 'text-cyan-400',
        };
      default:
        return {
          iconWrap: 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30 text-[#8b5cf6]',
          label: 'text-[#8b5cf6]',
          chevron: 'text-[#8b5cf6]',
        };
    }
  };

  const renderIcon = (id: string) => {
    if (id === 'cybersecurity') return <Lock className="w-6 h-6" strokeWidth={1.6} />;
    if (id === 'embedded') return <Code2 className="w-6 h-6" strokeWidth={1.6} />;
    return <Cpu className="w-6 h-6" strokeWidth={1.6} />;
  };

  return (
    <section id="expertise" className="py-20 border-b border-[#232038]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-xs text-[#8b5cf6] tracking-widest uppercase mb-3">
          // 02. core technical pillars
        </div>
        <h2 className="text-3xl font-bold text-white mb-10">Architectural Expertise</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPERTISE_PILLARS.map((pillar) => {
            const styles = getStyles(pillar.tone);
            return (
              <div
                key={pillar.id}
                className="p-6 rounded-xl bg-[#100e18] border border-[#232038] flex flex-col justify-between glow-hover group"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-lg border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform ${styles.iconWrap}`}
                  >
                    {renderIcon(pillar.id)}
                  </div>
                  <span className={`font-mono text-xs ${styles.label}`}>{pillar.code}</span>
                  <h3 className="text-xl font-bold text-white mt-1 mb-3">{pillar.title}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {pillar.description}
                  </p>
                </div>

                <ul className="font-mono text-xs text-slate-300 space-y-2 border-t border-[#232038]/60 pt-4">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-center space-x-2">
                      <span className={styles.chevron}>›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
