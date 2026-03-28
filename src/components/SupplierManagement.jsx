import { useState } from 'react'

export default function SupplierManagement({ suppliers, onAdd, onDelete }) {
  const [newSupplier, setNewSupplier] = useState({ name: '', contact: '', phone: '', email: '' })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewSupplier({ ...newSupplier, [name]: value })
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newSupplier.name.trim()) {
      alert('Please enter a supplier name')
      return
    }
    onAdd(newSupplier)
    setNewSupplier({ name: '', contact: '', phone: '', email: '' })
  }

  return (
    <div className="supplier-management">
      <h2>Supplier Management</h2>

      <div className="form-section">
        <h3>Add New Supplier</h3>
        <form onSubmit={handleAdd}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Supplier Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={newSupplier.name}
                onChange={handleInputChange}
                placeholder="e.g., Tech Supplies Inc."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact">Contact Person</label>
              <input
                type="text"
                id="contact"
                name="contact"
                value={newSupplier.contact}
                onChange={handleInputChange}
                placeholder="e.g., John Doe"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={newSupplier.phone}
                onChange={handleInputChange}
                placeholder="e.g., 555-0101"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={newSupplier.email}
                onChange={handleInputChange}
                placeholder="e.g., john@company.com"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">Add Supplier</button>
        </form>
      </div>

      <div className="suppliers-list">
        <h3>Suppliers ({suppliers.length})</h3>
        {suppliers.length === 0 ? (
          <p className="empty-message">No suppliers yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="suppliers-table">
              <thead>
                <tr>
                  <th>Company Name</th>
                  <th>Contact Person</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map(supplier => (
                  <tr key={supplier.supplier_id}>
                    <td>{supplier.name}</td>
                    <td>{supplier.contact_person || '-'}</td>
                    <td>{supplier.phone || '-'}</td>
                    <td>{supplier.email || '-'}</td>
                    <td>
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          if (window.confirm('Are you sure?')) {
                            onDelete(supplier.supplier_id)
                          }
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
