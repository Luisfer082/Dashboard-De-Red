import React from 'react';

const MetricCard = ({ title, value, unit, icon: Icon, status = "neutral" }) => {
  
  // Lógica simple para determinar colores según el estado
  const getStatusColor = () => {
    switch (status) {
      case 'danger': return 'text-cyber-danger border-cyber-danger/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]';
      case 'success': return 'text-cyber-success border-cyber-success/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]';
      case 'warning': return 'text-yellow-400 border-yellow-400/50';
      default: return 'text-cyber-accent border-cyber-accent/30';
    }
  };

  const colorClass = getStatusColor();

  return (
    <div className={`p-4 rounded-xl bg-cyber-panel border transition-all duration-300 ${colorClass}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest">{title}</h3>
        {/* Renderizamos el icono si existe */}
        {Icon && <Icon className={`w-5 h-5 ${status === 'danger' ? 'text-cyber-danger' : 'text-slate-500'}`} />}
      </div>
      
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-slate-100">{value}</span>
        <span className="text-xs text-slate-500">{unit}</span>
      </div>
    </div>
  );
};

export default MetricCard;