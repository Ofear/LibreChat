import { useState, useEffect } from 'react';

interface AgentStatus {
  id: string;
  status: 'online' | 'offline';
  uptime: string;
  last_seen: string;
}

const DrClawMonitor = () => {
  const [agents, setAgents] = useState<AgentStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        // Placeholder: Replace with actual Dr. Claw API call
        // const response = await fetch('http://127.0.0.1:3000/status');
        // const data = await response.json();
        // setAgents(data.agents);

        // Mock data for now
        setAgents([
          { id: 'Dr. Claw', status: 'online', uptime: '2d 4h', last_seen: 'Just now' },
          { id: 'Neo', status: 'online', uptime: '4h 30m', last_seen: 'Just now' },
        ]);
        setLoading(false);
      } catch (err) {
        setError('Failed to connect to Dr. Claw');
        setLoading(false);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 30000); // Poll every 30s
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div>Loading Dr. Claw Status...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="p-4 bg-gray-100 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Dr. Claw Monitor</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div key={agent.id} className="bg-white p-3 rounded shadow border-l-4 border-blue-500">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{agent.id}</h3>
              <span className={`px-2 py-1 text-xs rounded-full ${agent.status === 'online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {agent.status}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">Uptime: {agent.uptime}</p>
            <p className="text-xs text-gray-400 mt-1">Last seen: {agent.last_seen}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DrClawMonitor;
