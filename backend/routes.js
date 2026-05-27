const express = require('express');
const { pool } = require('./db');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

router.post('/leads', async (req, res) => {
  const { name, phone, source } = req.body;
  
  if (!name || !phone || !source) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  try {
    const result = await pool.query(
      'INSERT INTO leads (name, phone, source) VALUES ($1, $2, $3) RETURNING *',
      [name, phone, source]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/leads', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/leads/:id', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  if (!status) {
    return res.status(400).json({ error: 'Status required' });
  }
  
  try {
    const result = await pool.query(
      'UPDATE leads SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/leads/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = await pool.query('DELETE FROM leads WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    
    res.json({ message: 'Lead deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/leads/search/:query', async (req, res) => {
  const { query } = req.params;
  
  try {
    const result = await pool.query(
      'SELECT * FROM leads WHERE LOWER(name) LIKE LOWER($1) OR phone LIKE $1 ORDER BY created_at DESC',
      [`%${query}%`]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/leads/stats', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COUNT(*) as total_leads,
        COUNT(CASE WHEN status = 'Converted' THEN 1 END) as converted,
        COUNT(CASE WHEN status = 'Interested' THEN 1 END) as interested,
        COUNT(CASE WHEN status = 'Not Interested' THEN 1 END) as not_interested
      FROM leads
    `);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
