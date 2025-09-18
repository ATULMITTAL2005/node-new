-- Task Manager Database Schema
-- This script creates the database and tasks table

CREATE DATABASE IF NOT EXISTS task_manager;
USE task_manager;

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    due_date DATE,
    status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert some sample data
INSERT INTO tasks (title, description, priority, due_date, status) VALUES
('Complete project documentation', 'Write comprehensive documentation for the task management system', 'high', '2025-09-25', 'pending'),
('Code review for authentication module', 'Review and test the user authentication implementation', 'medium', '2025-09-22', 'in_progress'),
('Database optimization', 'Optimize database queries and add proper indexing', 'low', '2025-09-30', 'pending'),
('Deploy to production', 'Deploy the application to production environment', 'high', '2025-09-28', 'pending');