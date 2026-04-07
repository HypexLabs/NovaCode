import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Files, 
  Terminal as TerminalIcon, 
  GitBranch, 
  Play, 
  Settings,
  Menu,
  X
} from 'lucide-react';
import CodeEditor from '../components/Editor/CodeEditor';
import FileExplorer from '../components/Editor/FileExplorer';
import Terminal from '../components/Editor/Terminal';
import GitUI from '../components/Editor/GitUI';
import { cn } from '../lib/utils';

type Tab = 'files' | 'git' | 'terminal';

export default function EditorPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('files');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentFile, setCurrentFile] = useState('index.ts');
  const [code, setCode] = useState('// Welcome to NovaCode\n\nconsole.log("Hello World");');

  // Mock file system
  const [files, setFiles] = useState([
    { name: 'index.ts', content: 'console.log("Hello World");', type: 'file' },
    { name: 'utils.ts', content: 'export const add = (a: number, b: number) => a + b;', type: 'file' },
    { name: 'package.json', content: '{\n  "name": "project",\n  "version": "1.0.0"\n}', type: 'file' },
  ]);

  const handleFileSelect = (fileName: string) => {
    const file = files.find(f => f.name === fileName);
    if (file) {
      setCurrentFile(fileName);
      setCode(file.content);
    }
  };

  const handleCodeChange = (newCode: string | undefined) => {
    if (newCode !== undefined) {
      setCode(newCode);
      setFiles(prev => prev.map(f => f.name === currentFile ? { ...f, content: newCode } : f));
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#0a0a0a] overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-white/5 flex items-center justify-between px-4 bg-[#0a0a0a] z-40">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} className="text-white/60" />
          </button>
          <div className="h-6 w-[1px] bg-white/10 mx-1" />
          <h1 className="font-bold text-sm tracking-tight text-white/90">
            {projectId} <span className="text-white/30 font-medium mx-2">/</span> {currentFile}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">
            <Play size={14} fill="currentColor" />
            Run
          </button>
          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <Settings size={18} className="text-white/60" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar (Mobile Drawer / Desktop Rail) */}
        <AnimatePresence mode="wait">
          {isSidebarOpen && (
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-72 border-r border-white/5 bg-[#0d0d0d] flex flex-col z-30"
            >
              <div className="flex-1 overflow-y-auto">
                {activeTab === 'files' && (
                  <FileExplorer 
                    files={files} 
                    currentFile={currentFile} 
                    onFileSelect={handleFileSelect} 
                  />
                )}
                {activeTab === 'git' && <GitUI />}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Editor Area */}
        <main className="flex-1 flex flex-col min-w-0 relative">
          <div className="flex-1 relative">
            <CodeEditor 
              code={code} 
              fileName={currentFile} 
              onChange={handleCodeChange} 
            />
          </div>

          {/* Bottom Terminal (Collapsible) */}
          <div className="h-64 border-t border-white/5 bg-[#0a0a0a]">
            <Terminal />
          </div>
        </main>

        {/* Sidebar Toggle & Tab Switcher (Floating on Mobile) */}
        <div className="fixed bottom-8 right-8 flex flex-col gap-3 z-50">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center shadow-2xl"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          
          <div className="flex flex-col bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl">
            <button 
              onClick={() => { setActiveTab('files'); setIsSidebarOpen(true); }}
              className={cn("p-3 transition-colors", activeTab === 'files' ? "text-blue-400 bg-white/5" : "text-white/40")}
            >
              <Files size={20} />
            </button>
            <button 
              onClick={() => { setActiveTab('git'); setIsSidebarOpen(true); }}
              className={cn("p-3 transition-colors", activeTab === 'git' ? "text-blue-400 bg-white/5" : "text-white/40")}
            >
              <GitBranch size={20} />
            </button>
            <button 
              onClick={() => setActiveTab('terminal')}
              className={cn("p-3 transition-colors", activeTab === 'terminal' ? "text-blue-400 bg-white/5" : "text-white/40")}
            >
              <TerminalIcon size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
