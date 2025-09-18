const mysql = require("mysql2/promise");
require("dotenv").config();

async function initializeDatabase() {
  let connection;

  try {
    // Connect to MySQL without specifying database first
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT,
    });

    console.log("Connected to MySQL server");

    // Create database if it doesn't exist
    await connection.execute(
      `CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`
    );
    console.log(`Database '${process.env.DB_NAME}' created or already exists`);

    // Use the database
    await connection.execute(`USE ${process.env.DB_NAME}`);

    // Create tasks table
    const createTableQuery = `
            CREATE TABLE IF NOT EXISTS tasks (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
                due_date DATE,
                status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `;

    await connection.execute(createTableQuery);
    console.log("Tasks table created successfully");

    // Insert sample data
    const insertSampleData = `
            INSERT IGNORE INTO tasks (id, title, description, priority, due_date, status) VALUES
            (1, 'Complete project documentation', 'Write comprehensive documentation for the task management system', 'high', '2025-09-25', 'pending'),
            (2, 'Code review for authentication module', 'Review and test the user authentication implementation', 'medium', '2025-09-22', 'in_progress'),
            (3, 'Database optimization', 'Optimize database queries and add proper indexing', 'low', '2025-09-30', 'pending'),
            (4, 'Deploy to production', 'Deploy the application to production environment', 'high', '2025-09-28', 'pending')
        `;

    await connection.execute(insertSampleData);
    console.log("Sample data inserted successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
  } finally {
    if (connection) {
      await connection.end();
      console.log("Database connection closed");
    }
  }
}

// Run the initialization
initializeDatabase();
