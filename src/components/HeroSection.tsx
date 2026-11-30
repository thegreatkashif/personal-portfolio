import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TYPEWRITER_ROLES } from '../data/portfolioData';
import { TopologyCanvas } from './TopologyCanvas';

interface HeroSectionProps {
  onOpenContactModal: () => void;
}

export function HeroSection({ onOpenContactModal }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(TYPEWRITER_ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const currentRole = TYPEWRITER_ROLES[roleIndex];
    let timeoutDuration = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentRole.length) {
      timeoutDuration = 2000;
    } else if (isDeleting && charIndex === 0) {
      timeoutDuration = 450;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPEWRITER_ROLES.length);
      } else if (isDeleting) {
        setCharIndex((prev) => prev - 1);
      } else {
        setCharIndex((prev) => prev + 1);
      }
    }, timeoutDuration);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  const currentText = TYPEWRITER_ROLES[roleIndex].substring(0, charIndex);

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 md:pt-40 md:pb-24 border-b border-[#232038]/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-[#232038] bg-[#100e18]/70 text-slate-400 font-mono text-xs mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>SYS_READY: Srinagar, Jammu &amp; Kashmir (34.0837° N, 74.7973° E)</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs text-[#8b5cf6] tracking-widest uppercase">
              $ run kashif_rather.sh --verbose
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
              Mohammad <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-pink-400 to-[#f43f5e]">
                Kashif Rather
              </span>
            </h1>

            <div className="font-mono text-lg sm:text-2xl text-slate-200 font-medium min-h-[36px] flex items-center">
              <span className="text-[#8b5cf6]">{currentText}</span>
              <span className="terminal-caret ml-0.5" aria-hidden="true" />
            </div>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              Engineer. Founder. Bare-metal security, embedded reverse engineering, and sovereign
              self-hosted infrastructure. Specializing in hardware exploitation, deterministic
              packet routing, and network defense architectures.
            </p>

            <div className="p-4 rounded-lg bg-[#100e18] border border-[#232038] font-mono text-xs text-slate-400 space-y-1.5">
              <p>
                <span className="text-[#f43f5e] font-semibold">Chairman &amp; CEO</span> at{' '}
                <a
                  href="https://zykashpharma.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 underline decoration-[#8b5cf6] hover:text-white transition-colors"
                >
                  Zykash Pharmaceuticals
                </a>
              </p>
              <p>
                <span className="text-[#8b5cf6] font-semibold">B.Tech CSE</span> (Class of 2027),
                University of Kashmir
              </p>
              <p>
                <span className="text-slate-500">Focus:</span> Low-level firmware mitigation &amp;
                sovereign hardware nodes
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#work"
                className="px-6 py-3 rounded bg-[#8b5cf6] hover:bg-[#8b5cf6]/90 text-white font-mono text-xs tracking-wider font-semibold transition-all duration-200 shadow-lg shadow-[#8b5cf6]/25 flex items-center space-x-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>VIEW SELECTED WORK</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenContactModal}
                className="px-6 py-3 rounded border border-[#232038] bg-[#100e18] hover:bg-[#13111f] text-slate-300 font-mono text-xs tracking-wider transition-all duration-200 hover:border-slate-500 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#8b5cf6]"
              >
                CONTACT TERMINAL
              </button>
            </div>

            <div className="pt-4 flex items-center space-x-6 text-xs font-mono text-slate-400">
              <span className="text-slate-600">// CONNECT:</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#8b5cf6] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#8b5cf6] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:kashifrather54@gmail.com"
                className="hover:text-[#f43f5e] transition-colors"
              >
                Email
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <TopologyCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
