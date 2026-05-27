import { useState, useEffect } from 'react'
import LeadForm from './components/LeadForm'
import LeadList from './components/LeadList'
import Dashboard from './components/Dashboard'
import SearchBar from './components/SearchBar'
import { getLeads } from './api'
import './App.css'

function App() {
  const [leads, setLeads] = useState([])
  const [displayLeads, setDisplayLeads] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchLeads = async () => {
    setLoading(true)
    try {
      const response = await getLeads()
      setLeads(response.data)
      setDisplayLeads(response.data)
    } catch (err) {
      console.error('Error fetching leads:', err)
    }
    setLoading(false)
  }

  const handleSearch = (results) => {
    if (results) {
      setDisplayLeads(results)
    } else {
      setDisplayLeads(leads)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  return (
    <>
      <header className="app-header">
        <h1>Lead Management System</h1>
        <p>Manage your sales leads efficiently</p>
      </header>
      
      <div className="app-container">
        <Dashboard />
        <LeadForm onLeadAdded={fetchLeads} />
        <SearchBar onSearch={handleSearch} />
        {loading ? <p>Loading...</p> : <LeadList leads={displayLeads} onLeadsUpdate={fetchLeads} />}
      </div>

    </>
  )
}

export default App

