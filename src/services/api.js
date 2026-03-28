import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Hardware API
export const hardwareAPI = {
  getAll: () => apiClient.get('/hardware'),
  getById: (id) => apiClient.get(`/hardware/${id}`),
  search: (query) => apiClient.get('/hardware/search', { params: { query } }),
  getLowStock: () => apiClient.get('/hardware/low-stock'),
  create: (data) => apiClient.post('/hardware', data),
  update: (id, data) => apiClient.put(`/hardware/${id}`, data),
  delete: (id) => apiClient.delete(`/hardware/${id}`)
};

// Stock API
export const stockAPI = {
  getAll: () => apiClient.get('/stock'),
  getByHardwareId: (hardwareId) => apiClient.get(`/stock/${hardwareId}`),
  updateQuantity: (hardwareId, quantity) => apiClient.put(`/stock/${hardwareId}/quantity`, { quantity }),
  updateReorderLevel: (hardwareId, reorderLevel) => apiClient.put(`/stock/${hardwareId}/reorder-level`, { reorderLevel })
};

// Issue API (Hardware Loans)
export const issueAPI = {
  getAll: () => apiClient.get('/issues'),
  getById: (id) => apiClient.get(`/issues/${id}`),
  getCurrentlyIssued: () => apiClient.get('/issues/current'),
  getByHardwareId: (hardwareId) => apiClient.get(`/issues/hardware/${hardwareId}`),
  create: (data) => apiClient.post('/issues', data),
  recordReturn: (id, returnDate) => apiClient.put(`/issues/${id}/return`, { returnDate }),
  delete: (id) => apiClient.delete(`/issues/${id}`)
};

// Category API
export const categoryAPI = {
  getAll: () => apiClient.get('/categories'),
  getById: (id) => apiClient.get(`/categories/${id}`),
  create: (data) => apiClient.post('/categories', data),
  update: (id, data) => apiClient.put(`/categories/${id}`, data),
  delete: (id) => apiClient.delete(`/categories/${id}`)
};

// Location API
export const locationAPI = {
  getAll: () => apiClient.get('/locations'),
  getById: (id) => apiClient.get(`/locations/${id}`),
  create: (data) => apiClient.post('/locations', data),
  update: (id, data) => apiClient.put(`/locations/${id}`, data),
  delete: (id) => apiClient.delete(`/locations/${id}`)
};

// Supplier API
export const supplierAPI = {
  getAll: () => apiClient.get('/suppliers'),
  getById: (id) => apiClient.get(`/suppliers/${id}`),
  create: (data) => apiClient.post('/suppliers', data),
  update: (id, data) => apiClient.put(`/suppliers/${id}`, data),
  delete: (id) => apiClient.delete(`/suppliers/${id}`)
};

// Stock Transaction API
export const transactionAPI = {
  create: (data) => apiClient.post('/transactions', data),
  getAll: () => apiClient.get('/transactions'),
  getByHardwareId: (hardwareId) => apiClient.get(`/transactions/hardware/${hardwareId}`)
};
