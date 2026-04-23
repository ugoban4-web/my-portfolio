export default function Skills({ t }) {
  return (
    <section id="skills" className="py-20 border-t border-zinc-800">
      <h2 className="text-3xl font-bold text-white mb-10">
        <span className="text-emerald-400">#</span> {t.skillsTitle}
      </h2>
      <div className="flex flex-wrap gap-4">
        {t.skills.map((skill, index) => (
          <div 
            key={index} 
            className="px-4 py-2 bg-[#121214] border border-zinc-800 rounded-md text-zinc-300 font-mono text-sm hover:border-emerald-500 hover:text-emerald-400 transition-colors cursor-default"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}