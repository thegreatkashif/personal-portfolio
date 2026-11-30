import { NOW_ITEMS } from '../data/portfolioData';

export function NowSection() {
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
    <section className="py-16 border-b border-[#232038]/60 bg-[#100e18]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f43f5e] animate-ping" />
          <span className="text-white font-bold tracking-wide uppercase">
            NOW // Currently Building &amp; Deploying:
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NOW_ITEMS.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-lg bg-[#13111f] border border-[#232038] flex items-start space-x-3"
            >
              <div
                className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${getDotClass(item.dotTone)}`}
              />
              <div>
                <div className="text-xs font-mono font-semibold text-white">{item.title}</div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
