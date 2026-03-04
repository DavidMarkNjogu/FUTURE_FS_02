import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'fs_crm',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function initializeDatabase() {
  try {
    const rootConnection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306', 10),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });
    
    await rootConnection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'fs_crm'}\`;`);
    await rootConnection.end();

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS leads (
        id INT AUTO_INCREMENT PRIMARY KEY,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        client_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        source VARCHAR(100),
        status VARCHAR(50) DEFAULT 'new',
        notes TEXT
      );
    `;
    await pool.query(createTableQuery);

    const [rows]: any = await pool.query('SELECT COUNT(*) as count FROM leads');
    if (rows[0].count === 0) {
      const dummyData = [
        ['David Mark Njogu', 'david.mark@futureinterns.com', 'Internal', 'new', 'Initial testing lead.'],
        ['Jane Doe', 'jane@example.com', 'Website', 'contacted', 'Follow up soon.'],
      ];
      const insertQuery = `INSERT INTO leads (client_name, email, source, status, notes) VALUES ?`;
      await pool.query(insertQuery, [dummyData]);
      console.log('Dummy data successfully inserted into fs_crm.leads table.');
    }
  } catch (error) {
    console.error('Failed to initialize database schema:', error);
  }
}

// Automatically execute schema verification and seeding right when the backend starts.
initializeDatabase();

export default pool;
