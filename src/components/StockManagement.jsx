import { useState } from 'react'

export default function StockManagement({ inventory, onUpdate }) {
  const [adjustments, setAdjustments] = useState({})
  const [notes, setNotes] = useState({})

  const handleQuantityChange = (hardware_id, newQuantity) => {
    setAdjustments({...adjustments, [hardware_id]: newQuantity})
  }

  const handleNoteChange = (hardware_id, note) => {
    setNotes({...notes, [hardware_id]: note})
  }

  const handleApplyAdjustment = (hardware_id) => {
    if (adjustments[hardware_id] !== undefined) {
      onUpdate(hardware_id, adjustments[hardware_id])
      setAdjustments({...adjustments, [hardware_id]: undefined})
      setNotes({...notes, [hardware_id]: ''})
      alert('Stock adjusted successfully!')
    }
  }

  const lowStockItems = inventory.filter(item => item.quantity <= item.reorderLevel)

  return (
    <div className="stock-management">
      <h2>Stock Management</h2>

      {lowStockItems.length > 0 && (
        <div className="alert alert-warning">
          <h3>⚠️ Low Stock Items ({lowStockItems.length})</h3>
          <ul>
            {lowStockItems.map(item => (
              <li key={item.hardware_id}><strong>{item.name}</strong> - Current: {item.quantity}, Reorder Level: {item.reorderLevel}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="table-wrapper">
        <table className="stock-table">
          <thead>
            <tr>
              <th>Asset Tag</th>
              <th>Product Name</th>
              <th>Current Stock</th>
              <th>Reorder Level</th>
              <th>Status</th>
              <th>New Quantity</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item.hardware_id} className={item.quantity <= item.reorderLevel ? 'low-stock' : ''}>
                <td>{item.asset_tag}</td>
                <td>{item.name}</td>
                <td className="qty-cell">{item.quantity}</td>
                <td>{item.reorderLevel}</td>
                <td>
                  {item.quantity <= item.reorderLevel ? (
                    <span className="status-badge danger">Low Stock</span>
                  ) : (
                    <span className="status-badge success">OK</span>
                  )}
                </td>
                <td>
                  <input
                    type="number"
                    min="0"
                    value={adjustments[item.hardware_id] !== undefined ? adjustments[item.hardware_id] : item.quantity}
                    onChange={(e) => handleQuantityChange(item.hardware_id, parseInt(e.target.value))}
                    className="qty-input"
                  />
                </td>
                <td>
                  <input
                    type="text"
                    placeholder="Add note..."
                    value={notes[item.hardware_id] || ''}
                    onChange={(e) => handleNoteChange(item.hardware_id, e.target.value)}
                    className="note-input"
                  />
                </td>
                <td>
                  {adjustments[item.hardware_id] !== undefined && adjustments[item.hardware_id] !== item.quantity ? (
                    <button 
                      className="btn btn-success btn-sm"
                      onClick={() => handleApplyAdjustment(item.hardware_id)}
                    >
                      Apply
                    </button>
                  ) : (
                    <span className="text-muted">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="stock-summary">
        <h3>Stock Summary</h3>
        <div className="summary-cards">
          <div className="summary-card">
            <h4>Total Items</h4>
            <p>{inventory.length}</p>
          </div>
          <div className="summary-card">
            <h4>Total Quantity</h4>
            <p>{inventory.reduce((sum, item) => sum + item.quantity, 0)}</p>
          </div>
          <div className="summary-card warning">
            <h4>Low Stock Items</h4>
            <p>{lowStockItems.length}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
