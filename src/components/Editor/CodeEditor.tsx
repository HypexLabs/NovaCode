import Editor from '@monaco-editor/react';

interface CodeEditorProps {
  code: string;
  fileName: string;
  onChange: (value: string | undefined) => void;
}

export default function CodeEditor({ code, fileName, onChange }: CodeEditorProps) {
  const getLanguage = (filename: string) => {
    const ext = filename.split('.').pop();
    switch (ext) {
      case 'ts':
      case 'tsx': return 'typescript';
      case 'js':
      case 'jsx': return 'javascript';
      case 'json': return 'json';
      case 'css': return 'css';
      case 'html': return 'html';
      default: return 'plaintext';
    }
  };

  return (
    <Editor
      height="100%"
      theme="vs-dark"
      language={getLanguage(fileName)}
      value={code}
      onChange={onChange}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        fontFamily: "'JetBrains Mono', monospace",
        lineNumbers: 'on',
        roundedSelection: true,
        scrollBeyondLastLine: false,
        readOnly: false,
        automaticLayout: true,
        padding: { top: 16 },
        cursorStyle: 'line',
        cursorBlinking: 'smooth',
        smoothScrolling: true,
        folding: true,
        bracketPairColorization: { enabled: true },
      }}
      loading={
        <div className="flex items-center justify-center h-full bg-[#0a0a0a]">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      }
    />
  );
}
