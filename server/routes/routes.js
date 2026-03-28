import express from 'express';
import { 
  hardwareController,
  stockController,
  issueController,
  categoryController, 
  locationController, 
  supplierController,
  stockTransactionController
} from '../controllers/controllers.js';

const router = express.Router();

// Hardware Routes
router.get('/hardware', hardwareController.getAll);
router.get('/hardware/search', hardwareController.search);
router.get('/hardware/low-stock', hardwareController.getLowStock);
router.get('/hardware/:id', hardwareController.getById);
router.post('/hardware', hardwareController.create);
router.put('/hardware/:id', hardwareController.update);
router.delete('/hardware/:id', hardwareController.delete);

// Stock Routes
router.get('/stock', stockController.getAll);
router.get('/stock/:hardwareId', stockController.getByHardwareId);
router.put('/stock/:hardwareId/quantity', stockController.updateQuantity);
router.put('/stock/:hardwareId/reorder-level', stockController.updateReorderLevel);

// Issue Routes (Hardware Loans/Checkouts)
router.get('/issues', issueController.getAll);
router.get('/issues/current', issueController.getCurrentlyIssued);
router.get('/issues/:id', issueController.getById);
router.get('/issues/hardware/:hardwareId', issueController.getByHardwareId);
router.post('/issues', issueController.create);
router.put('/issues/:id/return', issueController.recordReturn);
router.delete('/issues/:id', issueController.delete);

// Category Routes
router.get('/categories', categoryController.getAll);
router.get('/categories/:id', categoryController.getById);
router.post('/categories', categoryController.create);
router.put('/categories/:id', categoryController.update);
router.delete('/categories/:id', categoryController.delete);

// Location Routes
router.get('/locations', locationController.getAll);
router.get('/locations/:id', locationController.getById);
router.post('/locations', locationController.create);
router.put('/locations/:id', locationController.update);
router.delete('/locations/:id', locationController.delete);

// Supplier Routes
router.get('/suppliers', supplierController.getAll);
router.get('/suppliers/:id', supplierController.getById);
router.post('/suppliers', supplierController.create);
router.put('/suppliers/:id', supplierController.update);
router.delete('/suppliers/:id', supplierController.delete);

// Stock Transaction Routes
router.post('/transactions', stockTransactionController.create);
router.get('/transactions', stockTransactionController.getAll);
router.get('/transactions/hardware/:hardwareId', stockTransactionController.getByHardwareId);

export default router;
