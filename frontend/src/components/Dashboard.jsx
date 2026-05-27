import { useEffect, useState } from 'react';
import { getStats } from '../api';
import './Dashboard.css';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getStats();
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  if (!stats) return <p>Loading stats...</p>;

  const conversionRate = stats.total_leads > 0 
    ? ((stats.converted / stats.total_leads) * 100).toFixed(1) 
    : 0;

  return (
    <div className="dashboard">
      <h3>Dashboard</h3>
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-number">{stats.total_leads}</div>
          <div className="stat-label">Total Leads</div>
        </div>
        <div className="stat-card converted">
          <div className="stat-number">{stats.converted}</div>
          <div className="stat-label">Converted</div>
        </div>
        <div className="stat-card interested">
          <div className="stat-number">{stats.interested}</div>
          <div className="stat-label">Interested</div>
        </div>
        <div className="stat-card not-interested">
          <div className="stat-number">{stats.not_interested}</div>
          <div className="stat-label">Not Interested</div>
        </div>
        <div className="stat-card conversion">
          <div className="stat-number">{conversionRate}%</div>
          <div className="stat-label">Conversion Rate</div>
        </div>
      </div>
    </div>
  );
}
