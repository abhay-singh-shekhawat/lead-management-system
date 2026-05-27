import { useState } from 'react';
import { searchLeads } from '../api';
import './SearchBar.css';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (query.trim()) {
      try {
        const response = await searchLeads(query);
        onSearch(response.data);
      } catch (err) {
        console.error('Search error:', err);
      }
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearch(null);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search leads by name or phone..."
        value={query}
        onChange={handleChange}
      />
      <button type="submit">Search</button>
      {query && <button type="button" onClick={handleClear} className="clear-btn">Clear</button>}
    </form>
  );
}
