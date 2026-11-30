import { ExternalLink } from 'lucide-react';

export function VenturesSection() {
  return (
    <section id="ventures" className="py-20 border-b border-[#232038]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-xs text-[#f43f5e] tracking-widest uppercase mb-2">
          // 05. executive ventures
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Enterprises &amp; Ventures
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl mb-12">
          Distinct from laboratory research, these entities represent commercial execution,
          enterprise governance, and heritage preservation across Jammu &amp; Kashmir.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="venture-card p-8 rounded-2xl shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center space-x-2 text-xs font-mono text-[#f43f5e]">
                  <span className="w-2 h-2 rounded-full bg-[#f43f5e]" />
                  <span>PHARMACEUTICAL ENTERPRISE</span>
                </span>
                <span className="text-xs font-mono text-slate-500">CHAIRMAN &amp; CEO</span>
              </div>

              <h3 className="text-2xl font-bold text-white">Zykash Pharmaceuticals</h3>
              <div className="text-xs font-mono text-[#8b5cf6] mt-1 mb-4">
                Mohammad Kashif Rather — Chairman &amp; Chief Executive Officer
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                Leading pharmaceutical supply operations, ethical formulation distribution, and
                tech-driven inventory tracking across healthcare institutions. Overseeing executive
                governance, regulatory compliance, and strategic expansion.
              </p>
            </div>

            <div className="pt-6 border-t border-[#232038]/60 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-slate-400">
                <span className="block text-[10px] text-slate-500">CORPORATE STATUS</span>
                Active Corporation
              </div>
              <a
                href="https://zykashpharma.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded bg-[#13111f] border border-[#232038] hover:border-[#f43f5e] text-xs font-mono text-white transition-colors flex items-center space-x-2 whitespace-nowrap"
              >
                <span>zykashpharma.com</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#f43f5e]" />
              </a>
            </div>
          </div>

          <div className="venture-card p-8 rounded-2xl shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center space-x-2 text-xs font-mono text-[#8b5cf6]">
                  <span className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
                  <span>COMMERCE &amp; HERITAGE</span>
                </span>
                <span className="text-xs font-mono text-slate-500">VENTURE</span>
              </div>

              <h3 className="text-2xl font-bold text-white">Chinar Roots</h3>
              <div className="text-xs font-mono text-slate-400 mt-1 mb-4">
                Co-Founder &amp; Strategic Director
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                Dedicated to authentic regional heritage curation, artisanal provenance
                verification, and bringing organic Kashmir craftsmanship directly to global
                collectors through transparent supply chains.
              </p>
            </div>

            <div className="pt-6 border-t border-[#232038]/60 flex items-center justify-between gap-4">
              <div className="text-xs font-mono text-slate-400">
                <span className="block text-[10px] text-slate-500">HEADQUARTERS</span>
                Srinagar, Kashmir
              </div>
              <span className="text-xs font-mono text-slate-400">Sector: Heritage Commerce</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
