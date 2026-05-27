const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const initDb = async () => {
  const grantQuery = `
    GRANT USAGE ON SCHEMA public TO abhay;
    GRANT CREATE ON SCHEMA public TO abhay;
  `;
  
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS leads (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      phone VARCHAR(15) NOT NULL,
      source VARCHAR(50) NOT NULL,
      status VARCHAR(50) DEFAULT 'Interested',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  
  try {
    await pool.query(grantQuery);
    await pool.query(createTableQuery);
    console.log('Database initialized');
  } catch (error) {
    if (error.code === '42501') {
      console.log('Note: Ensure database user has proper permissions. Contact your database administrator.');
    } else {
      console.error('Database error:', error.message);
    }
  }
};

module.exports = { pool, initDb };
