const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a MySQL connection pool for efficient database interaction
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ucu_innovators_hub',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = {
  // Utility function to execute SQL queries and return the result rows
  query: async (sql, params) => {
    const [results, ] = await pool.execute(sql, params);
    return { rows: results }; // Returning as {rows: ...} for frontend compatibility
  },
  pool
};
