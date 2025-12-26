import React from 'react';
import { Terminal } from 'lucide-react';

const LogPanel = ({ logs }) => {
  return (
    <div className="bg-black/40 border border-cyber-accent/20 rounded-xl p-4 h-full flex flex-col font-mono text-xs">
      {/* Título */}
      <div className="flex items-center gap-2 mb-3 text-slate-400 border-b border-slate-800 pb-2">
        <Terminal size={14} />
        <span className="uppercase tracking-wider">System Logs</span>
      </div>

      {/* Lista de Logs */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
        {logs.map((log) => (
          <div key={log.id} className="flex gap-3">
            <span className="text-slate-600">[{log.time}]</span>
            <span className={`${
              log.type === 'danger' ? 'text-cyber-danger' : 
              log.type === 'success' ? 'text-cyber-success' : 
              log.type === 'warning' ? 'text-yellow-500' : 'text-slate-300'
            }`}>
              {log.type === 'danger' ? '⚠ ' : '> '}
              {log.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogPanel;