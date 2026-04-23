export default function Footer({ t }) {
  return (
    <footer id="contact" className="py-20 border-t border-zinc-800 mt-10">
      <div className="text-center max-w-2xl mx-auto space-y-6">
        <h2 className="text-4xl font-bold text-white tracking-tight">
          {t.footer.title}
        </h2>
        <p className="text-zinc-400">
          {t.footer.desc}
        </p>
        
        <div className="pt-6 flex justify-center gap-6">
          <a href={`mailto:${t.footer.email}`} className="text-emerald-400 hover:text-emerald-300 transition-colors font-mono underline decoration-emerald-500/30 underline-offset-4">
            {t.footer.email}
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white transition-colors font-mono">
            {t.footer.github}
          </a>
          <a href="https://t.me/fighit12" target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white transition-colors font-mono">
            {t.footer.telegram}
          </a>
        </div>
      </div>
      
      <div className="mt-20 text-center text-zinc-600 text-xs font-mono">
        © {new Date().getFullYear()} Yurii Hoban. {t.footer.rights}
      </div>
    </footer>
  );
}