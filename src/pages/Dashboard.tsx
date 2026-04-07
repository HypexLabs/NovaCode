import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Plus, FolderOpen, Settings, LogOut, Clock, Star, Code2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const recentProjects = [
    { id: '1', name: 'nova-editor', language: 'TypeScript', lastModified: '2h ago' },
    { id: '2', name: 'portfolio-site', language: 'React', lastModified: '1d ago' },
    { id: '3', name: 'api-server', language: 'Node.js', lastModified: '3d ago' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] p-6 pb-24">
      <header className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-white/40 text-sm font-medium">Welcome back, Developer</p>
        </div>
        <button 
          onClick={handleLogout}
          className="p-3 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
        >
          <LogOut size={20} className="text-white/60" />
        </button>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-10">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate('/projects')}
          className="flex flex-col items-center justify-center p-6 bg-blue-600 rounded-3xl gap-3 shadow-lg shadow-blue-600/20"
        >
          <Plus size={32} />
          <span className="font-bold">New Project</span>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl gap-3"
        >
          <FolderOpen size={32} className="text-white/60" />
          <span className="font-bold text-white/80">Open Local</span>
        </motion.button>
      </div>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Clock size={18} className="text-blue-400" />
            Recent Projects
          </h3>
          <button className="text-blue-400 text-sm font-semibold">See All</button>
        </div>
        <div className="space-y-3">
          {recentProjects.map((project) => (
            <motion.div
              key={project.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/editor/${project.id}`)}
              className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group hover:bg-white/10 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                  <Code2 size={24} className="text-white/40" />
                </div>
                <div>
                  <h4 className="font-bold text-white/90">{project.name}</h4>
                  <p className="text-xs text-white/40 font-medium">{project.language} • {project.lastModified}</p>
                </div>
              </div>
              <Star size={18} className="text-white/20 group-hover:text-yellow-500/50 transition-colors" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation (iOS Style) */}
      <nav className="fixed bottom-6 left-6 right-6 h-16 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl flex items-center justify-around px-4 shadow-2xl z-50">
        <button className="p-2 text-blue-400"><FolderOpen size={24} /></button>
        <button className="p-2 text-white/40"><Star size={24} /></button>
        <button className="p-2 text-white/40"><Settings size={24} /></button>
      </nav>
    </div>
  );
}
