import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const addLead = (data) => API.post('/leads', data);
export const getLeads = () => API.get('/leads');
export const updateLeadStatus = (id, status) => API.put(`/leads/${id}`, { status });
export const deleteLead = (id) => API.delete(`/leads/${id}`);
export const searchLeads = (query) => API.get(`/leads/search/${query}`);
export const getStats = () => API.get('/leads/stats');
