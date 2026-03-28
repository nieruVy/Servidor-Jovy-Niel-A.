export default function Dashboard({ inventory, categories, locations, suppliers }) {
  const lowStockItems = inventory.filter(item => item.quantity <= item.reorderLevel)
  const totalValue = inventory.reduce((sum, item) => sum + item.quantity, 0)
  const activeItems = inventory.filter(item => item.status === 'active').length

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Items</h3>
          <p className="stat-value">{inventory.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Quantity</h3>
          <p className="stat-value">{totalValue}</p>
        </div>
        <div className="stat-card">
          <h3>Active Items</h3>
          <p className="stat-value">{activeItems}</p>
        </div>
        <div className="stat-card">
          <h3>Categories</h3>
          <p className="stat-value">{categories.length}</p>
        </div>
        <div className="stat-card">
          <h3>Locations</h3>
          <p className="stat-value">{locations.length}</p>
        </div>
        <div className="stat-card">
          <h3>Suppliers</h3>
          <p className="stat-value">{suppliers.length}</p>
        </div>
      </div>

      {lowStockItems.length > 0 && (
        <div className="alert alert-warning">
          <h3>⚠️ Low Stock Alert</h3>
          <p>{lowStockItems.length} item(s) below reorder level:</p>
          <ul>
            {lowStockItems.map(item => (
              <li key={item.hardware_id}>{item.name} (Current: {item.quantity}, Reorder: {item.reorderLevel})</li>
            ))}
          </ul>
        </div>
      )}

      <div className="recent-inventory">
        <h3>Recent Items</h3>
        <table>
          <thead>
            <tr>
              <th>Asset Tag</th>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {inventory.slice(0, 5).map(item => (
              <tr key={item.hardware_id}>
                <td>{item.asset_tag}</td>
                <td>{item.name}</td>
                <td>{item.brand}</td>
                <td>{item.quantity || 0}</td>
                <td><span className={`status-badge ${item.status}`}>{item.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
