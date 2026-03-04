import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const initDb = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  });

  try {
    console.log('Connected to MySQL server. Creating database...');
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'leadflow'}\`;`);
    await connection.query(`USE \`${process.env.DB_NAME || 'leadflow'}\`;`);

    console.log('Creating tables...');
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
    await connection.query(createTableQuery);

    console.log('Database and table initialization successful!');
  } catch (err) {
    console.error('Error during database initialization:', err);
  } finally {
    await connection.end();
  }
};

initDb();
