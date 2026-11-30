import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

interface HeaderProps {
  onOpenContactModal?: () => void;
}

export function Header({ onOpenContactModal }: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = height > 0 ? Math.min(100, Math.max(0, (winScroll / height) * 100)) : 0;
      setScrollProgress(pct);

      const offset = 140;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#f43f5e] via-[#8b5cf6] to-[#06b6d4] z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />
      <header className="fixed top-0 left-0 w-full z-40 bg-[#07060b]/85 backdrop-blur-md border-b border-[#232038]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-mono text-sm tracking-wider font-semibold text-slate-100 flex items-center gap-2 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8b5cf6] rounded"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-[#f43f5e] group-hover:scale-110 transition-transform" />
            <span className="text-[#8b5cf6]">~/</span>
            <span>kashif</span>
            <span className="text-xs px-2 py-0.5 rounded bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20 ml-1 hidden sm:inline-block">
              NSOC // LAB
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center space-x-1 font-mono text-xs text-slate-400"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3 py-1.5 rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8b5cf6] ${
                    isActive
                      ? 'text-white bg-[#13111f] border border-[#232038]'
                      : 'hover:text-white border border-transparent'
                  }`}
                >
                  <span className="text-[#8b5cf6]">{item.num}</span> {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center space-x-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                if (onOpenContactModal && e.metaKey) {
                  e.preventDefault();
                  onOpenContactModal();
                }
              }}
              className="hidden sm:inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#f43f5e]/40 hover:border-[#f43f5e] text-slate-200 text-xs font-mono bg-[#f43f5e]/5 transition-all hover:bg-[#f43f5e]/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#f43f5e]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] animate-ping" />
              <span>Contact</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded text-slate-400 hover:text-white focus-visible:outline-2 focus-visible:outline-[#8b5cf6]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-[#100e18]/95 backdrop-blur-md border-b border-[#232038] px-4 py-5 space-y-3 font-mono text-sm">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className="block py-1.5 text-slate-300 hover:text-[#8b5cf6] transition-colors"
              >
                <span className="text-[#8b5cf6]">{item.num}</span> {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="inline-block mt-2 text-xs py-2 px-4 rounded bg-[#f43f5e]/20 text-[#f43f5e] border border-[#f43f5e]/40"
            >
              Connect Direct
            </a>
          </div>
        )}
      </header>
    </>
  );
}
