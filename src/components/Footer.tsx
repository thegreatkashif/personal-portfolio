export function Footer() {
  return (
    <footer className="border-t border-[#232038]/60 bg-[#07060b] py-8 font-mono text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-slate-300">© 2025 Mohammad Kashif Rather</span>
          <span className="mx-2">/</span>
          <span>Srinagar, Kashmir</span>
        </div>

        <div className="flex items-center space-x-6">
          <a
            href="https://github.com/thegreatkashif"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/thegreatkashif/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/kasshhhiiifff/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
        </div>

        <div className="flex items-center space-x-4">
          <span>built with caffeine and UART</span>
          <a href="#top" className="text-[#8b5cf6] hover:underline">
            ↑ Top
          </a>
        </div>
      </div>
    </footer>
  );
}
