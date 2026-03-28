import { useState } from 'react'

export default function ProductForm({ onSubmit, categories, locations, suppliers }) {
  const [form, setForm] = useState({
    assetTag: '',
    name: '',
    brand: '',
    model: '',
    categoryId: categories[0]?.category_id || '',
    locationId: locations[0]?.location_id || '',
    status: 'active',
    quantity: 0,
    reorderLevel: 5,
    purchaseDate: new Date().toISOString().split('T')[0]
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({
      ...form,
      [name]: (name === 'quantity' || name === 'reorderLevel' || name === 'categoryId' || name === 'locationId') ? parseInt(value) : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.assetTag || !form.name) {
      alert('Please fill in all required fields')
      return
    }
    onSubmit(form)
    setSubmitted(true)
    setTimeout(() => {
      setForm({
        assetTag: '',
        name: '',
        brand: '',
        model: '',
        categoryId: categories[0]?.category_id || '',
        locationId: locations[0]?.location_id || '',
        status: 'active',
        quantity: 0,
        reorderLevel: 5,
        purchaseDate: new Date().toISOString().split('T')[0]
      })
      setSubmitted(false)
    }, 2000)
  }

  return (
    <div className="product-form">
      <h2>Add New Product</h2>
      {submitted && <div className="alert alert-success">Product added successfully!</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="assetTag">Asset Tag *</label>
          <input
            type="text"
            id="assetTag"
            name="assetTag"
            value={form.assetTag}
            onChange={handleChange}
            placeholder="e.g., HW-001"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">Product Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g., Dell Monitor"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="brand">Brand</label>
            <input
              type="text"
              id="brand"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="e.g., Dell"
            />
          </div>

          <div className="form-group">
            <label htmlFor="model">Model</label>
            <input
              type="text"
              id="model"
              name="model"
              value={form.model}
              onChange={handleChange}
              placeholder='e.g., 24" LED'
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="categoryId">Category</label>
            <select id="categoryId" name="categoryId" value={form.categoryId} onChange={handleChange}>
              {categories.map(cat => (
                <option key={cat.category_id} value={cat.category_id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="locationId">Location</label>
            <select id="locationId" name="locationId" value={form.locationId} onChange={handleChange}>
              {locations.map(loc => (
                <option key={loc.location_id} value={loc.location_id}>{loc.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reorderLevel">Reorder Level</label>
            <input
              type="number"
              id="reorderLevel"
              name="reorderLevel"
              value={form.reorderLevel}
              onChange={handleChange}
              min="0"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="damaged">Damaged</option>
              <option value="retired">Retired</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="purchaseDate">Purchase Date</label>
            <input
              type="date"
              id="purchaseDate"
              name="purchaseDate"
              value={form.purchaseDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary btn-lg">Add Product</button>
      </form>
    </div>
  )
}
