import { useState, useEffect } from 'react'
import './App.css'
import Dashboard from './components/Dashboard'
import InventoryList from './components/InventoryList'
import ProductForm from './components/ProductForm'
import StockManagement from './components/StockManagement'
import IssueManagement from './components/IssueManagement'
import CategoryManagement from './components/CategoryManagement'
import LocationManagement from './components/LocationManagement'
import SupplierManagement from './components/SupplierManagement'
import { hardwareAPI, stockAPI, issueAPI, categoryAPI, locationAPI, supplierAPI } from './services/api'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [inventory, setInventory] = useState([])
  const [issues, setIssues] = useState([])
  const [categories, setCategories] = useState([])
  const [locations, setLocations] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all data on component mount
  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const [hwRes, issuesRes, catRes, locRes, supRes] = await Promise.all([
        hardwareAPI.getAll(),
        issueAPI.getAll(),
        categoryAPI.getAll(),
        locationAPI.getAll(),
        supplierAPI.getAll()
      ])

      setInventory(hwRes.data?.data || [])
      setIssues(issuesRes.data?.data || [])
      setCategories(catRes.data?.data || [])
      setLocations(locRes.data?.data || [])
      setSuppliers(supRes.data?.data || [])
    } catch (err) {
      console.error('Failed to load data:', err)
      setError('Failed to connect to server. Make sure the backend is running on http://localhost:5000')
      // Fallback to empty arrays if API fails
      setInventory([])
      setIssues([])
      setCategories([])
      setLocations([])
      setSuppliers([])
    } finally {
      setLoading(false)
    }
  }

  // Hardware CRUD operations
  const addProduct = async (product) => {
    try {
      const res = await hardwareAPI.create(product)
      if (res.data.success) {
        // Create stock entry automatically
        const hardwareId = res.data.data.hardware_id
        await stockAPI.updateQuantity(hardwareId, 0)
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to add hardware:', err)
      alert('Failed to add hardware. Check console for details.')
    }
  }

  const updateProduct = async (id, updates) => {
    try {
      const res = await hardwareAPI.update(id, updates)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to update hardware:', err)
      alert('Failed to update hardware.')
    }
  }

  const deleteProduct = async (id) => {
    try {
      const res = await hardwareAPI.delete(id)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to delete hardware:', err)
      alert('Failed to delete hardware.')
    }
  }

  const updateStock = async (id, quantity) => {
    try {
      const res = await stockAPI.updateQuantity(id, quantity)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to update stock:', err)
      alert('Failed to update stock.')
    }
  }

  // Issue CRUD operations
  const addIssue = async (issueData) => {
    try {
      const res = await issueAPI.create(issueData)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to create issue:', err)
      alert('Failed to issue hardware.')
    }
  }

  const recordIssueReturn = async (issueId, returnDate) => {
    try {
      const res = await issueAPI.recordReturn(issueId, returnDate)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to record return:', err)
      alert('Failed to record return.')
    }
  }

  const deleteIssue = async (issueId) => {
    try {
      const res = await issueAPI.delete(issueId)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to delete issue:', err)
      alert('Failed to delete issue.')
    }
  }

  // Category CRUD operations
  const addCategory = async (category) => {
    try {
      const res = await categoryAPI.create(category)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to add category:', err)
      alert('Failed to add category.')
    }
  }

  const deleteCategory = async (id) => {
    try {
      const res = await categoryAPI.delete(id)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to delete category:', err)
      alert('Failed to delete category.')
    }
  }

  // Location CRUD operations
  const addLocation = async (location) => {
    try {
      const res = await locationAPI.create(location)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to add location:', err)
      alert('Failed to add location.')
    }
  }

  const deleteLocation = async (id) => {
    try {
      const res = await locationAPI.delete(id)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to delete location:', err)
      alert('Failed to delete location.')
    }
  }

  // Supplier CRUD operations
  const addSupplier = async (supplier) => {
    try {
      const res = await supplierAPI.create(supplier)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to add supplier:', err)
      alert('Failed to add supplier.')
    }
  }

  const deleteSupplier = async (id) => {
    try {
      const res = await supplierAPI.delete(id)
      if (res.data.success) {
        await loadAllData()
      }
    } catch (err) {
      console.error('Failed to delete supplier:', err)
      alert('Failed to delete supplier.')
    }
  }

  const getPageComponent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard inventory={inventory} categories={categories} locations={locations} suppliers={suppliers} />
      case 'inventory':
        return <InventoryList inventory={inventory} onDelete={deleteProduct} onUpdate={updateProduct} categories={categories} locations={locations} />
      case 'add-product':
        return <ProductForm onSubmit={addProduct} categories={categories} locations={locations} suppliers={suppliers} />
      case 'stock':
        return <StockManagement inventory={inventory} onUpdate={updateStock} />
      case 'issues':
        return <IssueManagement hardware={inventory} issues={issues} onIssueCreate={addIssue} onIssueReturn={recordIssueReturn} onIssueDelete={deleteIssue} />
      case 'categories':
        return <CategoryManagement categories={categories} onAdd={addCategory} onDelete={deleteCategory} />
      case 'locations':
        return <LocationManagement locations={locations} onAdd={addLocation} onDelete={deleteLocation} />
      case 'suppliers':
        return <SupplierManagement suppliers={suppliers} onAdd={addSupplier} onDelete={deleteSupplier} />
      default:
        return <Dashboard inventory={inventory} categories={categories} locations={locations} suppliers={suppliers} />
    }
  }

  if (loading) {
    return (
      <div className="app-container">
        <nav className="navbar">
          <div className="navbar-header">
            <h1>📦 Hardware Stock Control System</h1>
          </div>
        </nav>
        <main className="main-content">
          <div style={{ padding: '60px 20px', textAlign: 'center' }}>
            <p style={{ fontSize: '18px', color: '#666' }}>Loading data from server...</p>
            <p style={{ fontSize: '14px', color: '#999' }}>Make sure the backend is running on http://localhost:5000</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="navbar-header">
          <h1>Hardware Stock Control System</h1>
        </div>
        <ul className="nav-menu">
          <li><button className={currentPage === 'dashboard' ? 'active' : ''} onClick={() => setCurrentPage('dashboard')}>Dashboard</button></li>
          <li><button className={currentPage === 'inventory' ? 'active' : ''} onClick={() => setCurrentPage('inventory')}>Inventory</button></li>
          <li><button className={currentPage === 'add-product' ? 'active' : ''} onClick={() => setCurrentPage('add-product')}>Add Hardware</button></li>
          <li><button className={currentPage === 'stock' ? 'active' : ''} onClick={() => setCurrentPage('stock')}>Stock Management</button></li>
          <li><button className={currentPage === 'issues' ? 'active' : ''} onClick={() => setCurrentPage('issues')}>Issue Management</button></li>
          <li><button className={currentPage === 'categories' ? 'active' : ''} onClick={() => setCurrentPage('categories')}>Categories</button></li>
          <li><button className={currentPage === 'locations' ? 'active' : ''} onClick={() => setCurrentPage('locations')}>Locations</button></li>
          <li><button className={currentPage === 'suppliers' ? 'active' : ''} onClick={() => setCurrentPage('suppliers')}>Suppliers</button></li>
        </ul>
      </nav>
      <main className="main-content">
        {error && (
          <div style={{
            padding: '20px',
            marginBottom: '20px',
            backgroundColor: '#fee',
            border: '1px solid #fcc',
            borderRadius: '4px',
            color: '#c00'
          }}>
            <strong>Warning:</strong> {error}
          </div>
        )}
        {getPageComponent()}
      </main>
    </div>
  )
}

export default App
