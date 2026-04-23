// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
export default function Projects({ t }) {
  return (
    <section id="projects" className="py-20 border-t border-zinc-800">
      {/* Анімований заголовок */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-white mb-10"
      >
        <span className="text-emerald-400">#</span> {t.projectsTitle}
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.projects.map((p, index) => (
          /* Анімована картка з затримкою (delay), щоб вони виїжджали по черзі */
          <motion.div 
            key={p.id} 
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="bg-[#121214] border border-zinc-800 p-6 rounded-xl hover:border-emerald-500/50 transition-colors group flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                {p.title}
              </h3>
              <p className="text-zinc-400 text-sm mb-6">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tags.map(tag => (
                  <span key={tag} className="text-xs font-mono bg-zinc-800/50 text-zinc-300 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Блок з посиланням, притиснутий до низу картки */}
            <div className="mt-auto pt-4 border-t border-zinc-800/50">
              <a 
                href={p.link} 
                target="_blank" 
                rel="noreferrer"
                className="text-sm font-mono text-emerald-400 hover:text-emerald-300 underline decoration-emerald-500/30 hover:decoration-emerald-400 underline-offset-4 transition-all"
              >
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white transition-colors font-mono">
            {t.footer.github}
          </a>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}