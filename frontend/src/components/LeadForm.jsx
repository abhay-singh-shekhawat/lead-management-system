import { useState } from 'react';
import { addLead } from '../api';
import './LeadForm.css';

export default function LeadForm({ onLeadAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    source: 'Call'
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Name and Phone are required');
      return;
    }

    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      setError('Phone must be 10 digits');
      return;
    }

    try {
      await addLead(formData);
      setFormData({ name: '', phone: '', source: 'Call' });
      onLeadAdded();
    } catch (err) {
      setError(err.response?.data?.error || 'Error adding lead');
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <h3>Add New Lead</h3>
      {error && <p className="error">{error}</p>}
      
      <input
        type="text"
        name="name"
        placeholder="Lead Name"
        value={formData.name}
        onChange={handleChange}
      />
      
      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
      />
      
      <select name="source" value={formData.source} onChange={handleChange}>
        <option value="Call">Call</option>
        <option value="WhatsApp">WhatsApp</option>
        <option value="Field">Field</option>
      </select>
      
      <button type="submit">Add Lead</button>
    </form>
  );
}
