import React from 'react';
import { Terminal, Shield, Wifi, WifiOff } from 'lucide-react';

const ServerList = ({ servers }) => {
  return (
    <div className="bg-cyber-panel border border-cyber-accent/20 rounded-xl overflow-hidden shadow-lg">
      
      {/* Header de la Tabla */}
      <div className="p-4 border-b border-cyber-accent/20 bg-cyber-dark/50 flex justify-between items-center">
        <h3 className="text-cyber-accent font-bold flex items-center gap-2">
          <Terminal size={18} />
          TOPOLOGÍA DE RED
        </h3>
        <span className="text-xs text-slate-500 bg-cyber-dark px-2 py-1 rounded border border-slate-700">
          DETECTADOS: {servers.length}
        </span>
      </div>

      {/* Tabla (Responsive) */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="uppercase bg-cyber-dark/30 text-xs text-slate-500">
            <tr>
              <th className="px-6 py-3">Nombre / ID</th>
              <th className="px-6 py-3">Dirección IP</th>
              <th className="px-6 py-3">Rol</th>
              <th className="px-6 py-3">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {/* AQUÍ ES DONDE OCURRE LA MAGIA DEL .MAP() */}
            {servers.map((server) => (
              <tr key={server.id} className="hover:bg-white/5 transition-colors">
                
                {/* Columna Nombre */}
                <td className="px-6 py-4 font-medium text-slate-200">
                  {server.name}
                </td>

                {/* Columna IP */}
                <td className="px-6 py-4 font-mono text-xs text-cyber-accent">
                  {server.ip}
                </td>

                {/* Columna Rol */}
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-slate-800 border border-slate-700">
                    <Shield size={10} />
                    {server.role}
                  </span>
                </td>

                {/* Columna Estado (Renderizado Condicional) */}
                <td className="px-6 py-4">
                  {server.status === 'online' ? (
                    <span className="flex items-center gap-2 text-cyber-success font-bold text-xs">
                      <Wifi size={14} /> ONLINE
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 text-cyber-danger font-bold text-xs">
                      <WifiOff size={14} /> OFFLINE
                    </span>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServerList;