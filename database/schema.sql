-- Web-Based Hardware Stock Control System
-- Database Schema - Aligned with Design Diagrams
-- Created for February 2026 Midterm Project
-- Uses ER Diagram: SUPPLIER, PURCHASE, CATEGORY, HARDWARE, LOCATION, STOCK, ISSUE

CREATE DATABASE IF NOT EXISTS inventory_system;

USE inventory_system;

-- ========================
-- Core Reference Tables
-- ========================

-- Users Table (for authentication & role-based access)
CREATE TABLE IF NOT EXISTS users (
  user_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  role ENUM('admin', 'warehouse_staff', 'manager', 'supplier') DEFAULT 'warehouse_staff',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_role (role)
);

-- Categories Table
CREATE TABLE IF NOT EXISTS categories (
  category_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Locations Table
CREATE TABLE IF NOT EXISTS locations (
  location_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  building VARCHAR(100),
  room VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Suppliers Table
CREATE TABLE IF NOT EXISTS suppliers (
  supplier_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  contact_person VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================
-- Hardware & Inventory Tables
-- ========================

-- Hardware Table (Main inventory items)
CREATE TABLE IF NOT EXISTS hardware (
  hardware_id INT PRIMARY KEY AUTO_INCREMENT,
  asset_tag VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(150) NOT NULL,
  brand VARCHAR(100),
  model VARCHAR(100),
  category_id INT NOT NULL,
  location_id INT,
  status ENUM('active', 'inactive', 'damaged', 'retired') DEFAULT 'active',
  purchase_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE RESTRICT,
  FOREIGN KEY (location_id) REFERENCES locations(location_id) ON DELETE SET NULL,
  INDEX idx_category (category_id),
  INDEX idx_location (location_id),
  INDEX idx_status (status),
  INDEX idx_asset_tag (asset_tag)
);

-- Stock Table (Inventory levels - separate from hardware details)
CREATE TABLE IF NOT EXISTS stock (
  stock_id INT PRIMARY KEY AUTO_INCREMENT,
  hardware_id INT NOT NULL UNIQUE,
  quantity INT NOT NULL DEFAULT 0,
  reorder_level INT NOT NULL DEFAULT 5,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (hardware_id) REFERENCES hardware(hardware_id) ON DELETE CASCADE,
  INDEX idx_hardware (hardware_id)
);

-- ========================
-- Purchase & Issue Tables
-- ========================

-- Purchase Table (Purchase Orders)
CREATE TABLE IF NOT EXISTS purchase (
  purchase_id INT PRIMARY KEY AUTO_INCREMENT,
  supplier_id INT NOT NULL,
  purchase_date DATE NOT NULL,
  total_cost DECIMAL(12, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (supplier_id) REFERENCES suppliers(supplier_id) ON DELETE RESTRICT,
  INDEX idx_supplier (supplier_id),
  INDEX idx_date (purchase_date)
);

-- Issue Table (Hardware Loans/Checkouts)
CREATE TABLE IF NOT EXISTS issue (
  issue_id INT PRIMARY KEY AUTO_INCREMENT,
  hardware_id INT NOT NULL,
  issue_date DATE NOT NULL,
  return_date DATE,
  issued_to VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (hardware_id) REFERENCES hardware(hardware_id) ON DELETE CASCADE,
  INDEX idx_hardware (hardware_id),
  INDEX idx_issue_date (issue_date),
  INDEX idx_return_date (return_date)
);

-- ========================
-- Transaction & Audit Tables
-- ========================

-- Stock Transactions Audit Table
CREATE TABLE IF NOT EXISTS stock_transactions (
  transaction_id INT PRIMARY KEY AUTO_INCREMENT,
  hardware_id INT NOT NULL,
  transaction_type ENUM('in', 'out', 'adjustment') NOT NULL,
  quantity INT NOT NULL,
  reference_number VARCHAR(100),
  notes TEXT,
  user_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hardware_id) REFERENCES hardware(hardware_id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
  INDEX idx_hardware (hardware_id),
  INDEX idx_type (transaction_type),
  INDEX idx_created (created_at)
);

-- Low Stock Alerts Table
CREATE TABLE IF NOT EXISTS low_stock_alerts (
  alert_id INT PRIMARY KEY AUTO_INCREMENT,
  hardware_id INT NOT NULL,
  current_quantity INT,
  reorder_level INT,
  status ENUM('active', 'resolved') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at TIMESTAMP NULL,
  FOREIGN KEY (hardware_id) REFERENCES hardware(hardware_id) ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_created (created_at)
);

-- Audit Log Table
CREATE TABLE IF NOT EXISTS audit_logs (
  log_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(255),
  table_name VARCHAR(50),
  record_id INT,
  old_values JSON,
  new_values JSON,
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_created (created_at)
);

-- ========================
-- Sample Data
-- ========================

-- Insert Users
INSERT INTO users (username, password, email, full_name, role) VALUES
('admin', '$2b$10$YourHashedPasswordHere', 'admin@inventory.com', 'Administrator', 'admin'),
('warehouse', '$2b$10$YourHashedPasswordHere', 'warehouse@inventory.com', 'Warehouse Staff', 'warehouse_staff'),
('manager', '$2b$10$YourHashedPasswordHere', 'manager@inventory.com', 'Manager User', 'manager'),
('supplier1', '$2b$10$YourHashedPasswordHere', 'supplier1@inventory.com', 'Supplier One', 'supplier');

-- Insert Categories
INSERT INTO categories (name, description) VALUES
('Computers', 'Desktop and laptop computers'),
('Monitors', 'Display monitors and screens'),
('Peripherals', 'Keyboards, mice, and other accessories'),
('Printers', 'Printing and scanning devices'),
('Network Equipment', 'Routers, switches, and networking devices');

-- Insert Locations
INSERT INTO locations (name, building, room) VALUES
('Office A', 'Building 1', '101'),
('Office B', 'Building 1', '102'),
('Warehouse', 'Building 2', 'WH-1'),
('Server Room', 'Building 2', 'SR-1'),
('Conference Room', 'Building 1', '201');

-- Insert Suppliers
INSERT INTO suppliers (name, contact_person, phone, email) VALUES
('Tech Solutions Inc.', 'John Smith', '555-0101', 'john@techsolutions.com'),
('Hardware Supplies Ltd.', 'Jane Doe', '555-0102', 'jane@hwsupplies.com'),
('Global Tech Distributors', 'Mike Johnson', '555-0103', 'mike@globaltechdist.com');

-- Insert Hardware Items
INSERT INTO hardware (asset_tag, name, brand, model, category_id, location_id, status, purchase_date) VALUES
('HW-001', 'Dell Monitor 24 inch', 'Dell', 'U2424H', 2, 1, 'active', '2024-01-15'),
('HW-002', 'Lenovo Keyboard', 'Lenovo', 'ThinkPad', 3, 1, 'active', '2024-02-10'),
('HW-003', 'HP Printer', 'HP', 'LaserJet Pro', 4, 3, 'active', '2024-01-20'),
('HW-004', 'Dell Desktop Computer', 'Dell', 'OptiPlex 7000', 1, 1, 'active', '2023-12-05'),
('HW-005', 'Cisco Network Switch', 'Cisco', 'Catalyst 2960', 5, 4, 'active', '2024-01-10'),
('HW-006', 'Logitech Mouse', 'Logitech', 'MX Master 3', 3, 1, 'active', '2024-03-01'),
('HW-007', 'Samsung Monitor 27 inch', 'Samsung', 'LU28E590DS', 2, 2, 'active', '2024-02-15');

-- Insert Stock Levels
INSERT INTO stock (hardware_id, quantity, reorder_level) VALUES
(1, 5, 2),
(2, 8, 3),
(3, 2, 1),
(4, 3, 1),
(5, 1, 1),
(6, 15, 5),
(7, 4, 2);

-- Insert Purchase Orders
INSERT INTO purchase (supplier_id, purchase_date, total_cost) VALUES
(1, '2024-01-10', 1500.00),
(2, '2024-02-05', 2000.00),
(3, '2024-03-01', 3500.00);

-- Insert Sample Issues (Hardware Loans)
INSERT INTO issue (hardware_id, issue_date, return_date, issued_to) VALUES
(1, '2024-03-10', '2024-03-17', 'John Doe'),
(2, '2024-03-12', NULL, 'Jane Smith'),
(6, '2024-03-15', NULL, 'Mike Wilson');

-- ========================
-- Database Views
-- ========================

-- View: Low Stock Items
CREATE VIEW low_stock_items AS
SELECT 
  h.hardware_id,
  h.asset_tag,
  h.name,
  s.quantity,
  s.reorder_level,
  c.name AS category,
  l.name AS location,
  (s.reorder_level - s.quantity) AS shortage
FROM hardware h
LEFT JOIN stock s ON h.hardware_id = s.hardware_id
LEFT JOIN categories c ON h.category_id = c.category_id
LEFT JOIN locations l ON h.location_id = l.location_id
WHERE s.quantity <= s.reorder_level AND h.status = 'active';

-- View: Inventory Summary by Category
CREATE VIEW inventory_summary AS
SELECT 
  c.name AS category,
  COUNT(h.hardware_id) AS total_items,
  SUM(s.quantity) AS total_quantity,
  SUM(s.reorder_level) AS total_reorder_level
FROM hardware h
JOIN categories c ON h.category_id = c.category_id
LEFT JOIN stock s ON h.hardware_id = s.hardware_id
WHERE h.status = 'active'
GROUP BY c.category_id, c.name;

-- View: Currently Issued Hardware
CREATE VIEW issued_hardware AS
SELECT 
  i.issue_id,
  h.asset_tag,
  h.name,
  i.issued_to,
  i.issue_date,
  i.return_date,
  CASE 
    WHEN i.return_date IS NULL THEN 'In Use'
    WHEN i.return_date >= CURDATE() THEN 'Overdue'
    ELSE 'Returned'
  END AS status
FROM issue i
JOIN hardware h ON i.hardware_id = h.hardware_id
WHERE h.status = 'active';
