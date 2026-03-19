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

    const createAdminsQuery = `
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        role ENUM('executive', 'sales_rep', 'lead_manager', 'support') DEFAULT 'sales_rep',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await pool.query(createAdminsQuery);

    try {
      await pool.query("ALTER TABLE admins ADD COLUMN role ENUM('executive', 'sales_rep', 'lead_manager', 'support') DEFAULT 'sales_rep'");
    } catch(e) { }

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS leads (
        id INT AUTO_INCREMENT PRIMARY KEY,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        follow_up_date TIMESTAMP NULL,
        client_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        source VARCHAR(100),
        status VARCHAR(50) DEFAULT 'new',
        notes TEXT
      );
    `;
    await pool.query(createTableQuery);

    const createActivitiesQuery = `
      CREATE TABLE IF NOT EXISTS lead_activities (
        id INT AUTO_INCREMENT PRIMARY KEY,
        lead_id INT NOT NULL,
        activity_type ENUM('note', 'status_change', 'meeting_link', 'email_sent') NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
      );
    `;
    await pool.query(createActivitiesQuery);

    try {
      await pool.query('ALTER TABLE leads ADD COLUMN follow_up_date TIMESTAMP NULL;');
    } catch(e) { }

    try {
      await pool.query('ALTER TABLE leads ADD COLUMN lead_score INT DEFAULT 0, ADD COLUMN last_contacted TIMESTAMP NULL;');
    } catch(e) { }

    try {
      const advancedTables = `
        CREATE TABLE IF NOT EXISTS user_settings (
          id INT PRIMARY KEY AUTO_INCREMENT,
          user_id INT NOT NULL,
          preferred_video_platform ENUM('google_meet', 'zoom') DEFAULT 'google_meet',
          zoom_access_token TEXT NULL,
          zoom_refresh_token TEXT NULL,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES admins(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS scheduled_meetings (
          id INT PRIMARY KEY AUTO_INCREMENT,
          lead_id INT NOT NULL,
          user_id INT NOT NULL,
          meeting_type ENUM('15min', '30min', '60min', 'custom') DEFAULT '30min',
          scheduled_at TIMESTAMP NOT NULL,
          meeting_link TEXT,
          location TEXT,
          status ENUM('scheduled', 'completed', 'cancelled', 'no_show') DEFAULT 'scheduled',
          calendar_event_id VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES admins(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS meeting_locations (
          id INT PRIMARY KEY AUTO_INCREMENT,
          name VARCHAR(255) NOT NULL,
          address TEXT NOT NULL,
          place_id VARCHAR(255),
          lat DECIMAL(10,8),
          lng DECIMAL(11,8),
          created_by INT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (created_by) REFERENCES admins(id)
        );

        CREATE TABLE IF NOT EXISTS email_templates (
          id INT PRIMARY KEY AUTO_INCREMENT,
          name VARCHAR(100) NOT NULL,
          subject VARCHAR(255) NOT NULL,
          body TEXT NOT NULL,
          created_by INT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (created_by) REFERENCES admins(id)
        );

        CREATE TABLE IF NOT EXISTS scheduled_emails (
          id INT PRIMARY KEY AUTO_INCREMENT,
          lead_id INT NOT NULL,
          template_id INT,
          subject VARCHAR(255),
          body TEXT,
          scheduled_at TIMESTAMP NOT NULL,
          sent_at TIMESTAMP NULL,
          status ENUM('pending', 'sent', 'failed') DEFAULT 'pending',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
          FOREIGN KEY (template_id) REFERENCES email_templates(id)
        );

        CREATE TABLE IF NOT EXISTS notifications (
          id INT PRIMARY KEY AUTO_INCREMENT,
          user_id INT NOT NULL,
          lead_id INT NULL,
          title VARCHAR(255) NOT NULL,
          message TEXT NOT NULL,
          is_read BOOLEAN DEFAULT FALSE,
          link VARCHAR(255),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES admins(id) ON DELETE CASCADE
        );
      `;
      const queries = advancedTables.split(';').filter((t) => t.trim().length > 5);
      for (let q of queries) {
         await pool.query(q);
      }
    } catch(e) { console.error('Advanced configuration tables injection skipped or conflicted', e); }

    const [adminRows]: any = await pool.query('SELECT COUNT(*) as count FROM admins');
    if (adminRows[0].count === 0) {
      await pool.query(`INSERT INTO admins (username, password_hash, role) VALUES ('admin', 'admin123', 'executive')`);
      await pool.query(`INSERT INTO admins (username, password_hash, role) VALUES ('sales', 'sales123', 'sales_rep')`);
      await pool.query(`INSERT INTO admins (username, password_hash, role) VALUES ('manager', 'manager123', 'lead_manager')`);
      await pool.query(`INSERT INTO admins (username, password_hash, role) VALUES ('support', 'support123', 'support')`);
      console.log('Dummy RBAC admins generated: admin, sales, manager, support.');
    }

    const [rows]: any = await pool.query('SELECT COUNT(*) as count FROM leads');
    if (rows[0].count === 0) {
      const dummyData = [
        ['David Mark Njogu', 'david.mark@futureinterns.com', 'Internal', 'new', 'Initial testing lead.', null],
        ['Jane Doe', 'jane@example.com', 'Website', 'contacted', 'Follow up soon.', new Date(Date.now() + 86400000)],
      ];
      const insertQuery = `INSERT INTO leads (client_name, email, source, status, notes, follow_up_date) VALUES ?`;
      await pool.query(insertQuery, [dummyData]);
    }
  } catch (error) {
    console.error('Failed to initialize database schema:', error);
  }
}

initializeDatabase();

export default pool;
