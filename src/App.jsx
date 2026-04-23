import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import { content } from './data';

function App() {
  const [lang, setLang] = useState('uk');
  const t = content[lang];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-300 font-sans selection:bg-emerald-500/30">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main className="max-w-5xl mx-auto px-6">
        <Hero t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <Footer t={t} />
      </main>
    </div>
  );
}

export default App;