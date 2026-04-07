import { GitBranch, GitCommit, GitPullRequest, History, Plus, Check } from 'lucide-react';

export default function GitUI() {
  const changes = [
    { name: 'index.ts', status: 'modified' },
    { name: 'utils.ts', status: 'added' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Source Control</h3>
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-white/5 rounded-md text-white/40 hover:text-white/80 transition-colors">
            <History size={14} />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-white/5 border border-white/10 rounded-xl p-3 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <GitBranch size={14} className="text-blue-400" />
            <span className="text-xs font-bold text-white/80">main</span>
          </div>
          <p className="text-[10px] text-white/40 font-medium">Synced with origin/main</p>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-white/30">Changes</h4>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white/60">2</span>
          </div>
          <div className="space-y-1">
            {changes.map((change) => (
              <div key={change.name} className="flex items-center justify-between group p-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${change.status === 'modified' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                  <span className="text-sm text-white/70 font-medium">{change.name}</span>
                </div>
                <button className="p-1 opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded transition-all">
                  <Plus size={14} className="text-white/40" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <textarea 
              placeholder="Commit message..."
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500/50 transition-colors resize-none h-24 font-medium"
            />
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-600/20">
            <GitCommit size={16} />
            Commit & Push
          </button>
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-white/5">
        <div className="flex items-center justify-between text-white/40">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <GitPullRequest size={14} />
              <span className="text-[10px] font-bold">0</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Check size={14} className="text-green-500" />
            <span className="text-[10px] font-bold">Up to date</span>
          </div>
        </div>
      </div>
    </div>
  );
}
