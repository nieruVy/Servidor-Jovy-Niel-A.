# Quick Start Guide - Inventory Management System

## 📋 Setup Instructions

### Step 1: Initial Setup

#### 1.1 Install Frontend Dependencies
```bash
cd c:\PFIT-06\inventory-system
npm install
npm install axios
```

#### 1.2 Install Backend Dependencies  
```bash
cd server
npm install
```

### Step 2: Database Setup

#### 2.1 Create MySQL Database
Make sure MySQL is running. Then execute the schema:

**On Windows:**
```bash
mysql -u root -p < ../database/schema.sql
```

Or manually in MySQL Workbench:
1. Open MySQL Workbench
2. Create new connection (if needed)
3. Open `database\schema.sql` file
4. Execute the script
5. Verify database `inventory_system` is created

**Database includes:**
- All tables with relationships
- Sample data (5 products, 3 categories, 5 locations, 3 suppliers)
- Views for common queries
- Audit logging tables

### Step 3: Configure Environment Variables

#### 3.1 Frontend (.env)
File: `inventory-system\.env`
```env
VITE_API_URL=http://localhost:5000/api
```

#### 3.2 Backend (.env)
File: `inventory-system\server\.env`
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=        # Leave empty if MySQL has no password
DB_NAME=inventory_system
NODE_ENV=development
PORT=5000
```

### Step 4: Start the Application

#### 4.1 Terminal 1 - Start Backend Server
```bash
cd c:\PFIT-06\inventory-system\server
npm run dev
```

**Expected output:**
```
╔════════════════════════════════════════════════════════╗
║   Inventory Management System Server                    ║
║   Running on: http://localhost:5000                     ║
║   Environment: development                             ║
║   Database: inventory_system                           ║
╚════════════════════════════════════════════════════════╝
```

#### 4.2 Terminal 2 - Start Frontend Server
```bash
cd c:\PFIT-06\inventory-system
npm run dev
```

**Expected output:**
```
  VITE v7.3.1  ready in 1469 ms

  ➜  Local:   http://localhost:5173/
```

### Step 5: Access the Application

Open your browser and navigate to:
```
http://localhost:5173/
```

---

## 🧪 Testing the API

### Method 1: Using Postman/Thunder Client

**Base URL:** `http://localhost:5000/api`

**Headers:**
```
Content-Type: application/json
```

**Test Endpoints:**

1. Get all products:
```
GET http://localhost:5000/api/products
```

2. Create a product:
```
POST http://localhost:5000/api/products
Body (JSON):
{
  "assetTag": "HW-010",
  "name": "Test Product",
  "brand": "TestBrand",
  "model": "Model X",
  "categoryId": 1,
  "locationId": 1,
  "quantity": 10,
  "reorderLevel": 5
}
```

3. Get categories:
```
GET http://localhost:5000/api/categories
```

### Method 2: Using curl

```bash
# Get all products
curl http://localhost:5000/api/products

# Get all categories
curl http://localhost:5000/api/categories

# Health check
curl http://localhost:5000/health
```

---

## 🐛 Troubleshooting

### Issue: "Cannot find module 'mysql2'"
**Solution:**
```bash
cd server
npm install mysql2
```

### Issue: "CORS error" or "Connection refused"
**Check:**
1. Backend server is running on port 5000: `lsof -i :5000`
2. Frontend .env has correct API URL: `VITE_API_URL=http://localhost:5000/api`
3. Check browser console for error details

### Issue: "Database connection failed"
**Check:**
1. MySQL is running: `mysqld --version`
2. Database `inventory_system` exists: `mysql -u root -p`
   ```sql
   SHOW DATABASES;
   USE inventory_system;
   SHOW TABLES;
   ```
3. `.env` credentials are correct

### Issue: "Cannot GET /api/products" (404)
**Check:**
1. Backend server is running
2. API URL in frontend .env is correct
3. Route is properly defined in `server/routes/routes.js`

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

---

## 📁 File Structure Guide

```
inventory-system/
├── src/
│   ├── components/              # All React components
│   │   ├── Dashboard.jsx        # Main dashboard view
│   │   ├── InventoryList.jsx    # Product listing
│   │   ├── ProductForm.jsx      # Add/edit products
│   │   ├── StockManagement.jsx  # Stock management
│   │   ├── CategoryManagement.jsx
│   │   ├── LocationManagement.jsx
│   │   └── SupplierManagement.jsx
│   ├── services/
│   │   └── api.js               # API service layer
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Main styles
│   └── main.jsx                 # Entry point
│
├── server/
│   ├── config/
│   │   └── db.js                # MySQL connection
│   ├── controllers/
│   │   └── controllers.js        # Business logic
│   ├── models/
│   │   └── models.js             # Database queries
│   ├── routes/
│   │   └── routes.js             # API endpoints
│   ├── server.js                # Express app
│   ├── package.json
│   └── .env
│
├── database/
│   └── schema.sql               # MySQL schema
│
└── README.md
```

---

## 🚀 Common Tasks

### Add a New Category
**Frontend:** Click "Categories" → Enter name → Click "Add"
**Backend:** Handled by `categoryController.create()`
**Database:** Saves to `categories` table

### Adjust Stock Level
1. Click "Stock Management"
2. Find product
3. Enter new quantity
4. Click "Apply"
5. Recorded in `stock_transactions` table

### View Low Stock Items
1. Dashboard shows alerts automatically
2. Or click "Stock Management" → filtered in red
3. Queries `products` table WHERE `quantity <= reorderLevel`

### Search Products
1. Go to Inventory List
2. Use search bar
3. Searches by asset tag, name, brand

---

## 📊 Sample Data

The database comes with sample data:

**Products:**
- HW-001: Dell Monitor 24" (5 in stock, reorder at 2)
- HW-002: Lenovo Keyboard (8 in stock, reorder at 3)
- HW-003: HP Printer (2 in stock, reorder at 1)
- HW-004: Dell 7000 Series (3 in stock, reorder at 1)
- HW-005: Network Switch (1 in stock, reorder at 1)

**Categories:** Computers, Monitors, Peripherals, Printers, Network Equipment

**Locations:** Office A, Office B, Warehouse, Server Room, Conference Room

**Suppliers:** Tech Solutions Inc., Hardware Supplies Ltd., Global Tech Distributors

---

## 📝 Development Workflow

### Adding a New Feature (Example: Product Status History)

1. **Backend:**
   - Create model method in `server/models/models.js`
   - Create controller in `server/controllers/controllers.js`
   - Add route in `server/routes/routes.js`

2. **Frontend:**
   - Create API service in `src/services/api.js`
   - Create component in `src/components/`
   - Add navigation in `App.jsx`
   - Style in `App.css`

3. **Database:**
   - Update schema if needed
   - Run migration script

---

## 🔒 Important Notes

1. **Security:** This is a development version. For production:
   - Add authentication (JWT)
   - Add role-based access control
   - Use HTTPS
   - Implement rate limiting
   - Add input sanitization

2. **Database Backups:** Regularly backup your MySQL database

3. **Error Logs:** Check browser console and server terminal for errors

4. **CORS:** Frontend and backend must be on allowed origins

---

## 📞 Support

For more information:
- Check README.md for detailed documentation
- Review API structure in `server/routes/routes.js`
- Check component props in React files
- See database schema in `database/schema.sql`

---

**Last Updated:** February 2026
**Version:** 1.0.0
