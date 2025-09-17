-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS task_scheduler;

-- Use the database
USE task_scheduler;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    firstName VARCHAR(255) NOT NULL,
    lastName VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager', 'user') DEFAULT 'user',
    isAvailable BOOLEAN DEFAULT TRUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    dueDate DATETIME,
    assignedUserId INT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assignedUserId) REFERENCES users(id) ON DELETE SET NULL
);

-- Create indexes for better performance
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_assigned_user ON tasks(assignedUserId);
CREATE INDEX idx_tasks_due_date ON tasks(dueDate);
CREATE INDEX idx_tasks_title ON tasks(title);
CREATE INDEX idx_tasks_description ON tasks(description);

-- Insert default admin user
INSERT IGNORE INTO users (email, password, firstName, lastName, role, isAvailable) VALUES
('admin@taskmanager.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'User', 'admin', TRUE),
('manager@taskmanager.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Manager', 'manager', TRUE),
('user1@taskmanager.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Alice', 'Johnson', 'user', TRUE),
('user2@taskmanager.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Bob', 'Smith', 'user', FALSE),
('user3@taskmanager.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Carol', 'Davis', 'user', TRUE);

-- Insert sample tasks
INSERT IGNORE INTO tasks (title, description, status, dueDate, assignedUserId) VALUES
('Database Maintenance', 'Perform routine database maintenance and optimization', 'pending', '2024-02-15 10:00:00', 2),
('Code Review', 'Review pull requests for the new feature implementation', 'in_progress', '2024-02-10 14:00:00', 3),
('Documentation Update', 'Update API documentation with new endpoints', 'completed', '2024-02-05 16:00:00', 4),
('Security Audit', 'Conduct security audit of the application', 'pending', '2024-02-20 09:00:00', 2),
('Performance Testing', 'Run performance tests on the new features', 'in_progress', '2024-02-12 11:00:00', 5);

