export default function Navbar({ lang, setLang, t }) {
  return (
    <header className="fixed top-0 w-full backdrop-blur-md bg-[#09090b]/80 border-b border-zinc-800 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-mono text-emerald-400 font-bold text-xl tracking-tighter">
          &lt;Yurii /&gt;
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#home" className="hover:text-emerald-400 transition-colors">{t.nav.home}</a>
          <a href="#projects" className="hover:text-emerald-400 transition-colors">{t.nav.projects}</a>
          <a href="#skills" className="hover:text-emerald-400 transition-colors">{t.nav.skills}</a>
        </nav>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'uk' ? 'en' : 'uk')}
            className="text-xs font-mono border border-zinc-700 px-2 py-1 rounded hover:border-emerald-400 hover:text-emerald-400 transition-colors"
          >
            {lang === 'uk' ? 'EN' : 'UA'}
          </button>
        </div>
      </div>
    </header>
  );
}