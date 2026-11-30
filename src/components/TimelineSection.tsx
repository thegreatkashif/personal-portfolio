import { TIMELINE_NODES, type TimelineNode } from '../data/portfolioData';

export function TimelineSection() {
  const getNodeStyle = (tone: TimelineNode['tone']) => {
    switch (tone) {
      case 'rose':
        return {
          circle: 'border-[#f43f5e] group-hover:bg-[#f43f5e]',
          period: 'text-[#f43f5e] font-medium',
        };
      case 'cyan':
        return {
          circle: 'border-cyan-400 group-hover:bg-cyan-400',
          period: 'text-slate-400',
        };
      case 'emerald':
        return {
          circle: 'border-emerald-400 group-hover:bg-emerald-400',
          period: 'text-slate-400',
        };
      default:
        return {
          circle: 'border-[#8b5cf6] group-hover:bg-[#8b5cf6]',
          period: 'text-[#8b5cf6] font-medium',
        };
    }
  };

  return (
    <section id="journey" className="py-20 border-b border-[#232038]/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-xs text-[#8b5cf6] tracking-widest uppercase mb-2">
          // 07. chronography
        </div>
        <h2 className="text-3xl font-bold text-white mb-12">Timeline &amp; Trajectory</h2>

        <div className="relative border-l-2 border-[#232038] ml-4 sm:ml-40 space-y-12 pb-6">
          {TIMELINE_NODES.map((node, index) => {
            const styles = getNodeStyle(node.tone);
            const periodColor =
              index >= 2 ? 'text-slate-400' : styles.period;

            return (
              <div key={node.id} className="relative pl-8 group">
                <div
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#07060b] border-2 transition-colors ${styles.circle}`}
                />
                <span
                  className={`hidden sm:block absolute -left-44 top-1 w-36 text-right text-xs font-mono ${periodColor}`}
                >
                  {node.period}
                </span>
                <div className={`text-xs font-mono sm:hidden mb-1 ${periodColor}`}>
                  {node.period}
                </div>
                <h3 className="text-lg font-bold text-white">{node.title}</h3>
                <p className="text-xs font-mono text-slate-400 mt-1 leading-relaxed">
                  {node.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
