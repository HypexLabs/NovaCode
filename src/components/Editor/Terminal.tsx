import { useEffect, useRef } from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

export default function Terminal() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);

  useEffect(() => {
    if (!terminalRef.current) return;

    const term = new XTerm({
      theme: {
        background: '#0a0a0a',
        foreground: '#ffffff',
        cursor: '#3b82f6',
        selectionBackground: 'rgba(59, 130, 246, 0.3)',
      },
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 13,
      cursorBlink: true,
      allowTransparency: true,
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);
    fitAddon.fit();

    term.writeln('\x1b[1;34mNovaCode Terminal v1.0.0\x1b[0m');
    term.writeln('Type \x1b[1;32mhelp\x1b[0m to see available commands.');
    term.write('\r\n\x1b[1;32m$\x1b[0m ');

    let currentLine = '';

    term.onData((data) => {
      const code = data.charCodeAt(0);
      if (code === 13) { // Enter
        term.write('\r\n');
        handleCommand(currentLine, term);
        currentLine = '';
        term.write('\x1b[1;32m$\x1b[0m ');
      } else if (code === 127) { // Backspace
        if (currentLine.length > 0) {
          currentLine = currentLine.slice(0, -1);
          term.write('\b \b');
        }
      } else {
        currentLine += data;
        term.write(data);
      }
    });

    xtermRef.current = term;

    const handleResize = () => fitAddon.fit();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      term.dispose();
    };
  }, []);

  const handleCommand = (command: string, term: XTerm) => {
    const cmd = command.trim().toLowerCase();
    if (cmd === 'help') {
      term.writeln('Available commands:');
      term.writeln('  help     - Show this help message');
      term.writeln('  ls       - List files');
      term.writeln('  clear    - Clear terminal');
      term.writeln('  git      - Git commands');
    } else if (cmd === 'ls') {
      term.writeln('index.ts  package.json  utils.ts');
    } else if (cmd === 'clear') {
      term.clear();
    } else if (cmd) {
      term.writeln(`Command not found: ${cmd}`);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2 border-b border-white/5 flex items-center justify-between bg-[#0d0d0d]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Terminal</span>
        </div>
      </div>
      <div ref={terminalRef} className="flex-1 overflow-hidden p-2" />
    </div>
  );
}
