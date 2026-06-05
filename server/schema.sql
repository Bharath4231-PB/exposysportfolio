-- Database creation
CREATE DATABASE IF NOT EXISTS exposys_portal;
USE exposys_portal;

-- 1. Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20) DEFAULT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) DEFAULT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Career applications table
CREATE TABLE IF NOT EXISTS career_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    position VARCHAR(255) NOT NULL,
    resume_url VARCHAR(500) NOT NULL,
    status ENUM('pending', 'reviewed', 'shortlisted', 'rejected') DEFAULT 'pending' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Services table
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    service_name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Projects table
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    image_url VARCHAR(500) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    feedback TEXT NOT NULL,
    rating INT DEFAULT 5,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Internship applications table
CREATE TABLE IF NOT EXISTS internship_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    education VARCHAR(255) NOT NULL,
    domain VARCHAR(100) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    resume_url VARCHAR(500) NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Workshop registrations table
CREATE TABLE IF NOT EXISTS workshop_registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    education VARCHAR(255) NOT NULL,
    workshop VARCHAR(255) NOT NULL,
    status ENUM('registered', 'confirmed', 'attended', 'cancelled') DEFAULT 'registered' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Data
INSERT INTO users (full_name, email, phone, password_hash, role) VALUES
('Admin User', 'admin@exposys.com', '1234567890', '$2a$10$w09951z68WcZ9l406Mlhpe.sX1eXhMh1jYg.2r1lR3wXl/vj015X2', 'admin'),
('John Doe', 'john@example.com', '9876543210', '$2a$10$w09951z68WcZ9l406Mlhpe.sX1eXhMh1jYg.2r1lR3wXl/vj015X2', 'user');
-- Note: Password for above users is 'password123' hashed with bcrypt.

INSERT INTO internship_applications (full_name, email, phone, education, domain, duration, resume_url, status) VALUES
('David Miller', 'david@example.com', '555-0101', 'Bachelor of Computer Science', 'Web Development', '3 Months', '/uploads/resumes/david_resume.pdf', 'pending'),
('Emily Davis', 'emily@example.com', '555-0102', 'B.Tech Information Technology', 'Data Science', '6 Months', '/uploads/resumes/emily_resume.pdf', 'approved');

INSERT INTO workshop_registrations (full_name, email, phone, education, workshop, status) VALUES
('Frank Wilson', 'frank@example.com', '555-0103', 'B.E. ECE', 'Internet of Things (IoT)', 'registered'),
('Grace Taylor', 'grace@example.com', '555-0104', 'M.Tech CSE', 'Machine Learning & AI', 'confirmed');

INSERT INTO contact_messages (name, email, phone, subject, message) VALUES
('Jane Smith', 'jane@example.com', '555-0199', 'Inquiry about Web Development', 'Hello, I would like to get a quote for a website development project.'),
('Bob Johnson', 'bob@example.com', '555-0144', 'Partnership Opportunity', 'Interested in partnering with Exposys for academic training.');

INSERT INTO career_applications (full_name, email, phone, position, resume_url, status) VALUES
('Alice Williams', 'alice@example.com', '555-0123', 'Frontend Developer', '/uploads/resumes/alice_resume.pdf', 'pending'),
('Charlie Brown', 'charlie@example.com', '555-0155', 'Full Stack Engineer', '/uploads/resumes/charlie_resume.pdf', 'shortlisted');

INSERT INTO services (service_name, description, image_url) VALUES
('Software Development', 'Custom software solutions tailored to your business needs, utilizing modern frameworks and agile methodologies.', '/images/services/software.jpg'),
('Web Development', 'High-performance, responsive websites and web applications built using cutting-edge technologies.', '/images/services/web.jpg'),
('Mobile App Development', 'Native and cross-platform mobile applications that provide seamless user experiences on iOS and Android.', '/images/services/mobile.jpg');

INSERT INTO projects (title, category, description, image_url) VALUES
('E-Commerce Platform', 'Web Development', 'A fully-featured e-commerce solution with real-time inventory and secure payments.', '/images/projects/ecommerce.jpg'),
('Health Track App', 'Mobile App', 'A mobile application for tracking personal fitness and health metrics.', '/images/projects/healthtrack.jpg');

INSERT INTO testimonials (client_name, company, feedback, rating) VALUES
('Sarah Jenkins', 'TechCorp', 'Exposys delivered our software solution ahead of schedule and the quality was outstanding!', 5),
('Michael Lee', 'EduGrow', 'The training program they set up for our graduates was incredibly detailed and helpful.', 5);
