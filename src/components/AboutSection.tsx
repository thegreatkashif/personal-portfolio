import { ABOUT_FACTS } from '../data/portfolioData';

export function AboutSection() {
  const getIndexClass = (tone: 'purple' | 'rose' | 'cyan') => {
    if (tone === 'rose') return 'text-[#f43f5e]';
    if (tone === 'cyan') return 'text-cyan-400';
    return 'text-[#8b5cf6]';
  };

  return (
    <section id="about" className="py-20 border-b border-[#232038]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-xs text-[#8b5cf6] tracking-widest uppercase mb-2">
          // 01. about
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-snug text-balance">
              Securing and connecting systems, <br />
              <span className="text-[#8b5cf6]">from silicon to servers.</span>
            </h2>

            <div className="space-y-4 text-slate-400 text-sm sm:text-base leading-relaxed font-light">
              <p>
                I am a 22-year-old computer science engineer based in Srinagar, Kashmir, pursuing
                my B.Tech at the University of Kashmir (Class of 2027). My technical focus centers
                on bare-metal systems, embedded firmware reverse engineering, network security, and
                sovereign self-hosted infrastructure.
              </p>
              <p>
                Beyond raw code, I balance technical precision with commercial enterprise as the
                Chairman &amp; CEO of{' '}
                <strong className="text-slate-200 font-medium">Zykash Pharmaceuticals</strong> and
                co-founder of <strong className="text-slate-200 font-medium">Chinar Roots</strong>
                . I thrive at the collision point of low-level machine execution and long-term
                organizational architecture.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            {ABOUT_FACTS.map((fact) => (
              <div
                key={fact.index}
                className="p-5 rounded-lg bg-[#100e18] border border-[#232038] hover:border-[#8b5cf6]/40 transition-colors glow-hover"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-mono text-xs ${getIndexClass(fact.indexTone)}`}>
                    {fact.index}
                  </span>
                  <span
                    className={`text-xs font-mono uppercase ${
                      fact.metaTone === 'rose' ? 'text-[#f43f5e]' : 'text-slate-500'
                    }`}
                  >
                    {fact.meta}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white">{fact.title}</h3>
                <p className="text-xs text-slate-400 mt-1 font-mono leading-relaxed">
                  {fact.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
