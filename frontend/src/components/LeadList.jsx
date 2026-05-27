import { useState } from 'react';
import { updateLeadStatus, deleteLead } from '../api';
import './LeadList.css';

export default function LeadList({ leads, onLeadsUpdate }) {
  const [updating, setUpdating] = useState(null);

  const handleStatusUpdate = async (id, newStatus) => {
    setUpdating(id);
    try {
      await updateLeadStatus(id, newStatus);
      onLeadsUpdate();
    } catch (err) {
      alert('Error updating lead');
    }
    setUpdating(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this lead?')) {
      try {
        await deleteLead(id);
        onLeadsUpdate();
      } catch (err) {
        alert('Error deleting lead');
      }
    }
  };

  if (leads.length === 0) {
    return <p className="no-leads">No leads found. Add one to get started!</p>;
  }

  return (
    <div className="lead-list">
      <h3>Leads ({leads.length})</h3>
      {leads.map(lead => (
        <div key={lead.id} className="lead-card">
          <div className="lead-info">
            <h4>{lead.name}</h4>
            <p><strong>Phone:</strong> {lead.phone}</p>
            <p><strong>Source:</strong> {lead.source}</p>
            <p><strong>Status:</strong> <span className={`status ${lead.status.toLowerCase()}`}>{lead.status}</span></p>
          </div>
          
          <div className="lead-actions">
            <select 
              value={lead.status} 
              onChange={(e) => handleStatusUpdate(lead.id, e.target.value)}
              disabled={updating === lead.id}
            >
              <option value="Interested">Interested</option>
              <option value="Not Interested">Not Interested</option>
              <option value="Converted">Converted</option>
            </select>
            <button onClick={() => handleDelete(lead.id)} className="delete-btn">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
