import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, Github, Globe, ChevronLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function ProjectSelection() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const templates = [
    { id: 'react', name: 'React Template', desc: 'Vite + React + Tailwind', icon: <Globe className="text-blue-400" /> },
    { id: 'node', name: 'Node.js App', desc: 'Express + TypeScript', icon: <Globe className="text-green-400" /> },
    { id: 'static', name: 'Static Site', desc: 'HTML/CSS/JS', icon: <Globe className="text-orange-400" /> },
  ];

  return (
    <div className="min-h-screen bg-[#050505] p-6">
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-2 bg-white/5 rounded-xl border border-white/10"
        >
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold tracking-tight">New Project</h2>
      </header>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
        <input 
          type="text"
          placeholder="Search templates or repos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500/50 transition-colors font-medium"
        />
      </div>

      <section className="mb-10">
        <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4 px-2">GitHub Repositories</h3>
        <button className="w-full p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-between group hover:bg-white/10 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
              <Github size={24} className="text-white/60" />
            </div>
            <div className="text-left">
              <h4 className="font-bold">Import from GitHub</h4>
              <p className="text-xs text-white/40 font-medium">Clone your existing repositories</p>
            </div>
          </div>
          <ArrowRight size={20} className="text-white/20 group-hover:text-white/60 transition-transform group-hover:translate-x-1" />
        </button>
      </section>

      <section>
        <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4 px-2">Quick Start Templates</h3>
        <div className="grid grid-cols-1 gap-3">
          {templates.map((template) => (
            <motion.button
              key={template.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/editor/${template.id}`)}
              className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-colors text-left"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                {template.icon}
              </div>
              <div>
                <h4 className="font-bold text-white/90">{template.name}</h4>
                <p className="text-xs text-white/40 font-medium">{template.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
}
