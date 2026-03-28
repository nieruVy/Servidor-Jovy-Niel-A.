import { useState } from 'react'

export default function CategoryManagement({ categories, onAdd, onDelete }) {
  const [newCategory, setNewCategory] = useState({ name: '', description: '' })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewCategory({ ...newCategory, [name]: value })
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newCategory.name.trim()) {
      alert('Please enter a category name')
      return
    }
    onAdd(newCategory)
    setNewCategory({ name: '', description: '' })
  }

  return (
    <div className="category-management">
      <h2>Category Management</h2>

      <div className="form-section">
        <h3>Add New Category</h3>
        <form onSubmit={handleAdd} className="form-inline">
          <div className="form-group">
            <label htmlFor="name">Category Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={newCategory.name}
              onChange={handleInputChange}
              placeholder="e.g., Monitors"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              type="text"
              id="description"
              name="description"
              value={newCategory.description}
              onChange={handleInputChange}
              placeholder="e.g., Display devices"
            />
          </div>

          <button type="submit" className="btn btn-primary">Add Category</button>
        </form>
      </div>

      <div className="categories-list">
        <h3>Categories ({categories.length})</h3>
        {categories.length === 0 ? (
          <p className="empty-message">No categories yet.</p>
        ) : (
          <div className="grid-cards">
            {categories.map(category => (
              <div key={category.category_id} className="card">
                <div className="card-body">
                  <h4>{category.name}</h4>
                  {category.description && <p>{category.description}</p>}
                </div>
                <div className="card-footer">
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      if (window.confirm('Are you sure?')) {
                        onDelete(category.category_id)
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
