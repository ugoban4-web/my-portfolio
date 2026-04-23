export default function Hero({ t }) {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-20">
      <div className="space-y-6">
        <p className="text-emerald-400 font-mono text-sm md:text-base">{t.hero.greeting}</p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">{t.hero.name}.</h1>
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-500">{t.hero.role}.</h2>
        <p className="max-w-2xl text-zinc-400 text-lg md:text-xl leading-relaxed pt-4">{t.hero.description}</p>
        <div className="pt-8 flex gap-4">
          <a href="#projects" className="border border-emerald-500 text-emerald-400 px-6 py-3 rounded-md font-medium hover:bg-emerald-500/10 transition-all">
            {t.hero.cta}
          </a>
        </div>
      </div>
    </section>
  );
}