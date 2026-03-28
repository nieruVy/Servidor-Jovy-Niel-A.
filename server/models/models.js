import pool from '../config/db.js';

export const hardwareModel = {
  // Get all hardware items
  async getAll() {
    const [rows] = await pool.query(
      `SELECT h.*, c.name as category, l.name as location, s.quantity, s.reorder_level
       FROM hardware h 
       LEFT JOIN categories c ON h.category_id = c.category_id 
       LEFT JOIN locations l ON h.location_id = l.location_id 
       LEFT JOIN stock s ON h.hardware_id = s.hardware_id
       ORDER BY h.created_at DESC`
    );
    return rows;
  },

  // Get hardware by ID
  async getById(hardwareId) {
    const [rows] = await pool.query(
      `SELECT h.*, c.name as category, l.name as location, s.quantity, s.reorder_level
       FROM hardware h 
       LEFT JOIN categories c ON h.category_id = c.category_id 
       LEFT JOIN locations l ON h.location_id = l.location_id 
       LEFT JOIN stock s ON h.hardware_id = s.hardware_id
       WHERE h.hardware_id = ?`,
      [hardwareId]
    );
    return rows[0];
  },

  // Create hardware
  async create(data) {
    const { assetTag, name, brand, model, categoryId, locationId, status, purchaseDate } = data;
    const [result] = await pool.query(
      `INSERT INTO hardware (asset_tag, name, brand, model, category_id, location_id, status, purchase_date) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [assetTag, name, brand, model, categoryId, locationId, status || 'active', purchaseDate || null]
    );
    return result.insertId;
  },

  // Update hardware
  async update(hardwareId, data) {
    const { name, brand, model, categoryId, locationId, status } = data;
    const [result] = await pool.query(
      `UPDATE hardware SET name=?, brand=?, model=?, category_id=?, location_id=?, status=?, updated_at=NOW() 
       WHERE hardware_id = ?`,
      [name, brand, model, categoryId, locationId, status, hardwareId]
    );
    return result.affectedRows;
  },

  // Delete hardware
  async delete(hardwareId) {
    const [result] = await pool.query('DELETE FROM hardware WHERE hardware_id = ?', [hardwareId]);
    return result.affectedRows;
  },

  // Search hardware
  async search(query) {
    const [rows] = await pool.query(
      `SELECT h.*, c.name as category, l.name as location, s.quantity, s.reorder_level
       FROM hardware h 
       LEFT JOIN categories c ON h.category_id = c.category_id 
       LEFT JOIN locations l ON h.location_id = l.location_id 
       LEFT JOIN stock s ON h.hardware_id = s.hardware_id
       WHERE h.asset_tag LIKE ? OR h.name LIKE ? OR h.brand LIKE ? 
       ORDER BY h.created_at DESC`,
      [`%${query}%`, `%${query}%`, `%${query}%`]
    );
    return rows;
  },

  // Get low stock items
  async getLowStock() {
    const [rows] = await pool.query(
      `SELECT h.*, c.name as category, l.name as location, s.quantity, s.reorder_level
       FROM hardware h 
       LEFT JOIN categories c ON h.category_id = c.category_id 
       LEFT JOIN locations l ON h.location_id = l.location_id 
       LEFT JOIN stock s ON h.hardware_id = s.hardware_id
       WHERE s.quantity <= s.reorder_level AND h.status = 'active'`
    );
    return rows;
  }
};

export const stockModel = {
  // Get all stock levels
  async getAll() {
    const [rows] = await pool.query(
      `SELECT s.*, h.asset_tag, h.name, h.category_id, h.location_id
       FROM stock s
       JOIN hardware h ON s.hardware_id = h.hardware_id
       ORDER BY h.name ASC`
    );
    return rows;
  },

  // Get stock by hardware ID
  async getByHardwareId(hardwareId) {
    const [rows] = await pool.query(
      'SELECT * FROM stock WHERE hardware_id = ?',
      [hardwareId]
    );
    return rows[0];
  },

  // Create stock entry
  async create(data) {
    const { hardwareId, quantity, reorderLevel } = data;
    const [result] = await pool.query(
      'INSERT INTO stock (hardware_id, quantity, reorder_level) VALUES (?, ?, ?)',
      [hardwareId, quantity || 0, reorderLevel || 5]
    );
    return result.insertId;
  },

  // Update stock quantity
  async updateQuantity(hardwareId, quantity) {
    const [result] = await pool.query(
      'UPDATE stock SET quantity = ?, updated_at = NOW() WHERE hardware_id = ?',
      [quantity, hardwareId]
    );
    return result.affectedRows;
  },

  // Update reorder level
  async updateReorderLevel(hardwareId, reorderLevel) {
    const [result] = await pool.query(
      'UPDATE stock SET reorder_level = ?, updated_at = NOW() WHERE hardware_id = ?',
      [reorderLevel, hardwareId]
    );
    return result.affectedRows;
  },

  // Delete stock entry
  async delete(hardwareId) {
    const [result] = await pool.query('DELETE FROM stock WHERE hardware_id = ?', [hardwareId]);
    return result.affectedRows;
  }
};

export const issueModel = {
  // Get all issues
  async getAll() {
    const [rows] = await pool.query(
      `SELECT i.*, h.asset_tag, h.name, c.name as category
       FROM issue i
       JOIN hardware h ON i.hardware_id = h.hardware_id
       LEFT JOIN categories c ON h.category_id = c.category_id
       ORDER BY i.issue_date DESC`
    );
    return rows;
  },

  // Get issue by ID
  async getById(issueId) {
    const [rows] = await pool.query(
      `SELECT i.*, h.asset_tag, h.name, c.name as category
       FROM issue i
       JOIN hardware h ON i.hardware_id = h.hardware_id
       LEFT JOIN categories c ON h.category_id = c.category_id
       WHERE i.issue_id = ?`,
      [issueId]
    );
    return rows[0];
  },

  // Get issues for hardware
  async getByHardwareId(hardwareId) {
    const [rows] = await pool.query(
      'SELECT * FROM issue WHERE hardware_id = ? ORDER BY issue_date DESC',
      [hardwareId]
    );
    return rows;
  },

  // Create issue (checkout hardware)
  async create(data) {
    const { hardwareId, issueDate, issuedTo } = data;
    const [result] = await pool.query(
      'INSERT INTO issue (hardware_id, issue_date, issued_to) VALUES (?, ?, ?)',
      [hardwareId, issueDate, issuedTo]
    );
    return result.insertId;
  },

  // Return issue (record return date)
  async recordReturn(issueId, returnDate) {
    const [result] = await pool.query(
      'UPDATE issue SET return_date = ?, updated_at = NOW() WHERE issue_id = ?',
      [returnDate, issueId]
    );
    return result.affectedRows;
  },

  // Get currently issued hardware (not yet returned)
  async getCurrentlyIssued() {
    const [rows] = await pool.query(
      `SELECT i.*, h.asset_tag, h.name, c.name as category
       FROM issue i
       JOIN hardware h ON i.hardware_id = h.hardware_id
       LEFT JOIN categories c ON h.category_id = c.category_id
       WHERE i.return_date IS NULL
       ORDER BY i.issue_date DESC`
    );
    return rows;
  },

  // Delete issue record
  async delete(issueId) {
    const [result] = await pool.query('DELETE FROM issue WHERE issue_id = ?', [issueId]);
    return result.affectedRows;
  }
};

export const categoryModel = {
  // Get all categories
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY name ASC');
    return rows;
  },

  // Get category by ID
  async getById(categoryId) {
    const [rows] = await pool.query('SELECT * FROM categories WHERE category_id = ?', [categoryId]);
    return rows[0];
  },

  // Create category
  async create(data) {
    const { name, description } = data;
    const [result] = await pool.query(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description]
    );
    return result.insertId;
  },

  // Update category
  async update(categoryId, data) {
    const { name, description } = data;
    const [result] = await pool.query(
      'UPDATE categories SET name=?, description=?, updated_at=NOW() WHERE category_id = ?',
      [name, description, categoryId]
    );
    return result.affectedRows;
  },

  // Delete category
  async delete(categoryId) {
    const [result] = await pool.query('DELETE FROM categories WHERE category_id = ?', [categoryId]);
    return result.affectedRows;
  }
};

export const locationModel = {
  // Get all locations
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM locations ORDER BY name ASC');
    return rows;
  },

  // Get location by ID
  async getById(locationId) {
    const [rows] = await pool.query('SELECT * FROM locations WHERE location_id = ?', [locationId]);
    return rows[0];
  },

  // Create location
  async create(data) {
    const { name, building, room } = data;
    const [result] = await pool.query(
      'INSERT INTO locations (name, building, room) VALUES (?, ?, ?)',
      [name, building, room]
    );
    return result.insertId;
  },

  // Update location
  async update(locationId, data) {
    const { name, building, room } = data;
    const [result] = await pool.query(
      'UPDATE locations SET name=?, building=?, room=?, updated_at=NOW() WHERE location_id = ?',
      [name, building, room, locationId]
    );
    return result.affectedRows;
  },

  // Delete location
  async delete(locationId) {
    const [result] = await pool.query('DELETE FROM locations WHERE location_id = ?', [locationId]);
    return result.affectedRows;
  }
};

export const supplierModel = {
  // Get all suppliers
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM suppliers ORDER BY name ASC');
    return rows;
  },

  // Get supplier by ID
  async getById(supplierId) {
    const [rows] = await pool.query('SELECT * FROM suppliers WHERE supplier_id = ?', [supplierId]);
    return rows[0];
  },

  // Create supplier
  async create(data) {
    const { name, contactPerson, phone, email } = data;
    const [result] = await pool.query(
      'INSERT INTO suppliers (name, contact_person, phone, email) VALUES (?, ?, ?, ?)',
      [name, contactPerson || null, phone || null, email || null]
    );
    return result.insertId;
  },

  // Update supplier
  async update(supplierId, data) {
    const { name, contactPerson, phone, email } = data;
    const [result] = await pool.query(
      'UPDATE suppliers SET name=?, contact_person=?, phone=?, email=?, updated_at=NOW() WHERE supplier_id = ?',
      [name, contactPerson, phone, email, supplierId]
    );
    return result.affectedRows;
  },

  // Delete supplier
  async delete(supplierId) {
    const [result] = await pool.query('DELETE FROM suppliers WHERE supplier_id = ?', [supplierId]);
    return result.affectedRows;
  }
};

export const stockTransactionModel = {
  // Record stock transaction
  async create(data) {
    const { hardwareId, transactionType, quantity, referenceNumber, notes, userId } = data;
    const [result] = await pool.query(
      `INSERT INTO stock_transactions (hardware_id, transaction_type, quantity, reference_number, notes, user_id) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [hardwareId, transactionType, quantity, referenceNumber || null, notes || null, userId || null]
    );
    return result.insertId;
  },

  // Get transactions for hardware
  async getByHardwareId(hardwareId) {
    const [rows] = await pool.query(
      'SELECT * FROM stock_transactions WHERE hardware_id = ? ORDER BY created_at DESC',
      [hardwareId]
    );
    return rows;
  },

  // Get all transactions
  async getAll() {
    const [rows] = await pool.query(
      `SELECT st.*, h.name as hardware_name, h.asset_tag, u.full_name as user_name 
       FROM stock_transactions st 
       LEFT JOIN hardware h ON st.hardware_id = h.hardware_id 
       LEFT JOIN users u ON st.user_id = u.user_id 
       ORDER BY st.created_at DESC`
    );
    return rows;
  }
};
