import { hardwareModel, stockModel, issueModel, categoryModel, locationModel, supplierModel, stockTransactionModel } from '../models/models.js';

// Hardware Controllers
export const hardwareController = {
  async getAll(req, res) {
    try {
      const hardware = await hardwareModel.getAll();
      res.json({ success: true, data: hardware });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const hardware = await hardwareModel.getById(id);
      if (!hardware) {
        return res.status(404).json({ success: false, message: 'Hardware not found' });
      }
      res.json({ success: true, data: hardware });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async create(req, res) {
    try {
      const { assetTag, name, brand, model, categoryId, locationId, status, purchaseDate } = req.body;
      
      if (!assetTag || !name || !categoryId) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
      }

      const hardwareId = await hardwareModel.create(req.body);
      
      // Create stock entry
      await stockModel.create({ 
        hardwareId, 
        quantity: 0, 
        reorderLevel: 5 
      });
      
      res.status(201).json({ success: true, message: 'Hardware created', data: { hardware_id: hardwareId } });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await hardwareModel.update(id, req.body);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Hardware not found' });
      }
      res.json({ success: true, message: 'Hardware updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await hardwareModel.delete(id);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Hardware not found' });
      }
      res.json({ success: true, message: 'Hardware deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async search(req, res) {
    try {
      const { query } = req.query;
      if (!query) {
        return res.status(400).json({ success: false, message: 'Search query required' });
      }
      const hardware = await hardwareModel.search(query);
      res.json({ success: true, data: hardware });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getLowStock(req, res) {
    try {
      const hardware = await hardwareModel.getLowStock();
      res.json({ success: true, data: hardware });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

// Stock Controllers
export const stockController = {
  async getAll(req, res) {
    try {
      const stock = await stockModel.getAll();
      res.json({ success: true, data: stock });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getByHardwareId(req, res) {
    try {
      const { hardwareId } = req.params;
      const stock = await stockModel.getByHardwareId(hardwareId);
      if (!stock) {
        return res.status(404).json({ success: false, message: 'Stock not found' });
      }
      res.json({ success: true, data: stock });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async updateQuantity(req, res) {
    try {
      const { hardwareId } = req.params;
      const { quantity } = req.body;
      
      if (quantity === undefined) {
        return res.status(400).json({ success: false, message: 'Quantity required' });
      }

      const affectedRows = await stockModel.updateQuantity(hardwareId, quantity);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Stock not found' });
      }
      
      res.json({ success: true, message: 'Stock quantity updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async updateReorderLevel(req, res) {
    try {
      const { hardwareId } = req.params;
      const { reorderLevel } = req.body;
      
      if (reorderLevel === undefined) {
        return res.status(400).json({ success: false, message: 'Reorder level required' });
      }

      const affectedRows = await stockModel.updateReorderLevel(hardwareId, reorderLevel);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Stock not found' });
      }
      
      res.json({ success: true, message: 'Reorder level updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

// Issue Controllers (Hardware Loans)
export const issueController = {
  async getAll(req, res) {
    try {
      const issues = await issueModel.getAll();
      res.json({ success: true, data: issues });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const issue = await issueModel.getById(id);
      if (!issue) {
        return res.status(404).json({ success: false, message: 'Issue not found' });
      }
      res.json({ success: true, data: issue });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getByHardwareId(req, res) {
    try {
      const { hardwareId } = req.params;
      const issues = await issueModel.getByHardwareId(hardwareId);
      res.json({ success: true, data: issues });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async create(req, res) {
    try {
      const { hardwareId, issueDate, issuedTo } = req.body;
      
      if (!hardwareId || !issueDate || !issuedTo) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
      }

      const issueId = await issueModel.create(req.body);
      res.status(201).json({ success: true, message: 'Hardware issued', data: { issue_id: issueId } });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async recordReturn(req, res) {
    try {
      const { id } = req.params;
      const { returnDate } = req.body;
      
      if (!returnDate) {
        return res.status(400).json({ success: false, message: 'Return date required' });
      }

      const affectedRows = await issueModel.recordReturn(id, returnDate);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Issue not found' });
      }
      
      res.json({ success: true, message: 'Hardware return recorded' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getCurrentlyIssued(req, res) {
    try {
      const issues = await issueModel.getCurrentlyIssued();
      res.json({ success: true, data: issues });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await issueModel.delete(id);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Issue not found' });
      }
      res.json({ success: true, message: 'Issue record deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

// Category Controllers
export const categoryController = {
  async getAll(req, res) {
    try {
      const categories = await categoryModel.getAll();
      res.json({ success: true, data: categories });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const category = await categoryModel.getById(id);
      if (!category) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
      res.json({ success: true, data: category });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async create(req, res) {
    try {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ success: false, message: 'Category name required' });
      }
      const categoryId = await categoryModel.create(req.body);
      res.status(201).json({ success: true, message: 'Category created', data: { category_id: categoryId } });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await categoryModel.update(id, req.body);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
      res.json({ success: true, message: 'Category updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await categoryModel.delete(id);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Category not found' });
      }
      res.json({ success: true, message: 'Category deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

// Location Controllers
export const locationController = {
  async getAll(req, res) {
    try {
      const locations = await locationModel.getAll();
      res.json({ success: true, data: locations });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const location = await locationModel.getById(id);
      if (!location) {
        return res.status(404).json({ success: false, message: 'Location not found' });
      }
      res.json({ success: true, data: location });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async create(req, res) {
    try {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ success: false, message: 'Location name required' });
      }
      const locationId = await locationModel.create(req.body);
      res.status(201).json({ success: true, message: 'Location created', data: { location_id: locationId } });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await locationModel.update(id, req.body);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Location not found' });
      }
      res.json({ success: true, message: 'Location updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await locationModel.delete(id);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Location not found' });
      }
      res.json({ success: true, message: 'Location deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

// Supplier Controllers
export const supplierController = {
  async getAll(req, res) {
    try {
      const suppliers = await supplierModel.getAll();
      res.json({ success: true, data: suppliers });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const supplier = await supplierModel.getById(id);
      if (!supplier) {
        return res.status(404).json({ success: false, message: 'Supplier not found' });
      }
      res.json({ success: true, data: supplier });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async create(req, res) {
    try {
      const { name } = req.body;
      if (!name) {
        return res.status(400).json({ success: false, message: 'Supplier name required' });
      }
      const supplierId = await supplierModel.create(req.body);
      res.status(201).json({ success: true, message: 'Supplier created', data: { supplier_id: supplierId } });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await supplierModel.update(id, req.body);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Supplier not found' });
      }
      res.json({ success: true, message: 'Supplier updated' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const affectedRows = await supplierModel.delete(id);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: 'Supplier not found' });
      }
      res.json({ success: true, message: 'Supplier deleted' });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};

// Stock Transaction Controllers
export const stockTransactionController = {
  async create(req, res) {
    try {
      const { hardwareId, transactionType, quantity } = req.body;
      
      if (!hardwareId || !transactionType || !quantity) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
      }

      const transactionId = await stockTransactionModel.create(req.body);
      res.status(201).json({ success: true, message: 'Transaction recorded', data: { transaction_id: transactionId } });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getAll(req, res) {
    try {
      const transactions = await stockTransactionModel.getAll();
      res.json({ success: true, data: transactions });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  async getByHardwareId(req, res) {
    try {
      const { hardwareId } = req.params;
      const transactions = await stockTransactionModel.getByHardwareId(hardwareId);
      res.json({ success: true, data: transactions });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
};
