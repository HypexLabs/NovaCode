import { File, Folder, Plus, Search, MoreVertical } from 'lucide-react';
import { cn } from '../../lib/utils';

interface FileItem {
  name: string;
  type: 'file' | 'folder';
  content: string;
}

interface FileExplorerProps {
  files: FileItem[];
  currentFile: string;
  onFileSelect: (name: string) => void;
}

export default function FileExplorer({ files, currentFile, onFileSelect }: FileExplorerProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Explorer</h3>
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-white/5 rounded-md text-white/40 hover:text-white/80 transition-colors">
            <Plus size={14} />
          </button>
          <button className="p-1.5 hover:bg-white/5 rounded-md text-white/40 hover:text-white/80 transition-colors">
            <Search size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        <div className="px-4 py-2 flex items-center gap-2 text-white/30">
          <Folder size={16} />
          <span className="text-xs font-bold uppercase tracking-tight">Project Root</span>
        </div>

        <div className="space-y-[1px]">
          {files.map((file) => (
            <button
              key={file.name}
              onClick={() => onFileSelect(file.name)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors group",
                currentFile === file.name 
                  ? "bg-blue-500/10 text-blue-400 border-r-2 border-blue-500" 
                  : "text-white/60 hover:bg-white/5 hover:text-white/90"
              )}
            >
              <div className="flex items-center gap-3">
                <File size={16} className={cn(currentFile === file.name ? "text-blue-400" : "text-white/20")} />
                <span className="font-medium truncate">{file.name}</span>
              </div>
              <MoreVertical size={14} className="opacity-0 group-hover:opacity-100 text-white/20 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
