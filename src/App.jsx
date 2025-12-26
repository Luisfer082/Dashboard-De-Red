import Layout from './components/Layout';
import MetricCard from './components/MetricCard';
import ServerList from './components/ServerList';
import LogPanel from './components/LogPanel'; // Importamos el nuevo componente
import useNetworkSimulation from './hooks/useNetworkSimulation';
import { Activity, Server, Wifi, ShieldAlert } from 'lucide-react';

function App() {
  const { stats, servers, logs } = useNetworkSimulation();

  const getLatencyStatus = (ms) => {
    if (ms > 50) return 'danger';
    if (ms > 35) return 'warning';
    return 'success';
  };

  return (
    <Layout>
      {/* SECCIÓN 1: Métricas Superiores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard title="Latencia Global" value={stats.latency} unit="ms" icon={Activity} status={getLatencyStatus(stats.latency)} />
        <MetricCard title="Ancho de Banda" value={stats.bandwidth} unit="Mbps" icon={Wifi} status="neutral" />
        <MetricCard title="Dispositivos" value={servers.length} unit="Nodos" icon={Server} status="neutral" />
        <MetricCard title="Packet Loss" value={stats.packetLoss} unit="%" icon={ShieldAlert} status={stats.packetLoss > 2 ? 'danger' : 'success'} />
      </div>

      {/* SECCIÓN 2: Panel Principal (Tabla + Logs) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
        {/* Columna Izquierda: Tabla (ocupa 2 espacios) */}
        <div className="lg:col-span-2 h-full">
          <ServerList servers={servers} />
        </div>

        {/* Columna Derecha: Logs (ocupa 1 espacio) */}
        <div className="h-full">
          <LogPanel logs={logs} />
        </div>
      </div>
    </Layout>
  );
}

export default App;