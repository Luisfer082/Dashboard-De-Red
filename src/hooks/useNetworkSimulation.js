import { useState, useEffect } from 'react';

const useNetworkSimulation = () => {
  const [stats, setStats] = useState({
    latency: 24,
    bandwidth: 850,
    packetLoss: 0.1,
    status: 'ONLINE'
  });

  const [servers] = useState([
    { id: 1, name: 'Main-Gateway', ip: '192.168.1.1', status: 'online', role: 'Router' },
    { id: 2, name: 'Auth-Server', ip: '10.0.0.55', status: 'online', role: 'Database' },
    { id: 3, name: 'Proxy-01', ip: '10.0.0.12', status: 'offline', role: 'Proxy' },
  ]);

  // NUEVO: Estado para los logs
  const [logs, setLogs] = useState([
    { id: 1, time: '12:00:01', text: 'System initialized...', type: 'info' },
    { id: 2, time: '12:00:02', text: 'Connected to Main-Gateway', type: 'success' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Actualizar métricas (igual que antes)
      setStats(prev => ({
        ...prev,
        latency: Math.floor(Math.random() * (60 - 20 + 1) + 20),
        bandwidth: Math.floor(Math.random() * (950 - 800 + 1) + 800),
        packetLoss: Number((Math.random()).toFixed(2)) // Pequeña variación
      }));

      // 2. Generar Logs aleatorios (Nuevo)
      const messages = [
        { text: 'Ping check: OK', type: 'info' },
        { text: 'Packet validation complete', type: 'success' },
        { text: 'Scanning ports...', type: 'warning' },
        { text: 'Syncing database...', type: 'info' },
        { text: 'Firewall: Blocked intrusion attempt', type: 'danger' } // Mensaje hacker 😎
      ];

      // Solo añadimos log el 30% de las veces para no saturar
      if (Math.random() > 0.7) {
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        const newLog = {
          id: Date.now(), // ID único basado en tiempo
          time: new Date().toLocaleTimeString('es-ES'),
          text: randomMsg.text,
          type: randomMsg.type
        };

        // Añadimos el nuevo log al principio y mantenemos solo los últimos 10
        setLogs(prevLogs => [newLog, ...prevLogs].slice(0, 10));
      }

    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return { stats, servers, logs }; // Retornamos también los logs
};

export default useNetworkSimulation;