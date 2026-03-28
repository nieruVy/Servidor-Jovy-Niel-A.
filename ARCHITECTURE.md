# Architecture & Technical Design Document

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER (React + Vite)                  │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                     React Components                         │  │
│  │  ▪ Dashboard        ▪ ProductForm      ▪ InventoryList     │  │
│  │  ▪ StockMgmt       ▪ CategoryMgmt     ▪ LocationMgmt       │  │
│  │  ▪ SupplierMgmt    ▪ Navigation       ▪ Responsive UI      │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              ▲                                      │
│                              │ HTTP/JSON (Axios)                    │
│                              ▼                                      │
│                    http://localhost:5173                            │
└─────────────────────────────────────────────────────────────────────┘
                               │
                               │ REST API Calls
                               │ Port 5000
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    SERVER LAYER (Node.js/Express)                  │
│                   http://localhost:5000/api                        │
│                                                                     │
│  ┌────────────┐  ┌──────────────┐  ┌────────────────────────────┐ │
│  │   Routes   │  │ Controllers  │  │        Models              │ │
│  │            │  │              │  │                            │ │
│  │ /products  │→ │ Product      │→ │ SELECT * FROM products    │ │
│  │ /categories│  │ Category     │  │ INSERT INTO products...   │ │
│  │ /locations │  │ Location     │  │ UPDATE products SET...    │ │
│  │ /suppliers │  │ Supplier     │  │ DELETE FROM products...   │ │
│  │ /transact. │  │ Transaction  │  │                            │ │
│  └────────────┘  └──────────────┘  └────────────────────────────┘ │
│                              ▲                                      │
│                              │ Parameterized Queries                │
│                              ▼                                      │
│                    Database Connection (MySQL2)                     │
└─────────────────────────────────────────────────────────────────────┘
                               │
                               │ TCP/IP
                               │ Port 3306
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                   DATABASE LAYER (MySQL 8.0+)                       │
│                 Database: inventory_system                          │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │                Core Tables                                  │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐   │   │
│  │  │ products │ │categories│ │locations │ │  suppliers │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └────────────┘   │   │
│  │                                                            │   │
│  │  ┌─────────────────┐  ┌──────────────┐  ┌────────────┐  │   │
│  │  │stock_trans.     │  │purchase_orders  │audit_logs │  │   │
│  │  └─────────────────┘  └──────────────┘  └────────────┘  │   │
│  │                                                            │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │           Database Views & Indexes                  │ │   │
│  │  │  ▪ low_stock_items     ▪ inventory_summary         │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  └────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow Architecture

### Example: Creating a New Product

```
1. USER ACTION (Frontend)
   └─ User fills ProductForm & clicks "Add Product"
      └─ Form validation (client-side)

2. API REQUEST (Frontend)
   └─ axios.post('/api/products', productData)
   └─ Headers: { Content-Type: 'application/json' }
   └─ Body: { assetTag, name, brand, model, categoryId, ... }

3. SERVER ROUTE (Express)
   └─ POST /api/products
   └─ Route Handler: productController.create()

4. CONTROLLER LOGIC (Business Logic)
   ├─ Validate required fields
   ├─ Sanitize inputs
   └─ Call model.create()

5. DATABASE QUERY (Model)
   ├─ INSERT INTO products (...)
   ├─ Parameterized query (SQL injection protection)
   └─ Return insertId

6. RESPONSE (Server)
   └─ {
       success: true,
       message: 'Product created',
       data: { product_id: 12 }
     }

7. STATE UPDATE (Frontend)
   └─ Update UI
   └─ Show success message
   └─ Refresh product list
```

### Example: Querying Products with Low Stock

```
1. USER ACTION
   └─ Click Dashboard or Stock Management

2. COMPONENT MOUNT (useEffect)
   └─ productAPI.getLowStock()

3. API REQUEST
   └─ GET /api/products/low-stock

4. DATABASE QUERY
   └─ SELECT * FROM products
      WHERE quantity <= reorder_level
      AND status = 'active'

5. RESPONSE
   └─ [
       { 
         product_id: 3,
         name: 'HP Printer',
         quantity: 2,
         reorder_level: 1,
         category: 'Printers'
       },
       ...more items
     ]

6. FRONT END
   └─ Display in alert box
   └─ Highlight rows in table
   └─ Count in statistics
```

## Component Architecture

### Frontend Component Hierarchy

```
App (Main)
├── navbar (Navigation)
│   ├── Dashboard
│   ├── Inventory
│   ├── Add Product
│   ├── Stock Management
│   ├── Categories
│   ├── Locations
│   └── Suppliers
│
├── Dashboard Component
│   ├── Stats Grid (Cards)
│   ├── Low Stock Alert
│   └── Recent Inventory Table
│
├── InventoryList Component
│   ├── Filter Bar
│   ├── Product Table
│   │   ├── Edit Mode
│   │   └── Action Buttons (Edit/Delete)
│   └── Status Badges
│
├── ProductForm Component
│   ├── Form Fields
│   │   ├── Asset Tag
│   │   ├── Product Name
│   │   ├── Brand & Model
│   │   ├── Category Dropdown
│   │   ├── Location Dropdown
│   │   ├── Quantity
│   │   └── Reorder Level
│   └── Submit Button
│
├── StockManagement Component
│   ├── Low Stock Alert
│   ├── Stock Table
│   │   ├── Product Info
│   │   ├── Current Stock
│   │   ├── New Quantity Input
│   │   ├── Notes Field
│   │   └── Apply Button
│   └── Summary Cards
│
├── CategoryManagement Component
│   ├── Add Category Form
│   └── Category Cards
│       └── Delete Button
│
├── LocationManagement Component
│   ├── Add Location Form
│   └── Location Cards
│       └── Delete Button
│
└── SupplierManagement Component
    ├── Add Supplier Form
    └── Supplier Table
        └── Delete Button
```

## Database Schema Relationships

```
users (1) ──────── (many) stock_transactions
           └──────────────── (many) audit_logs

categories (1) ─── (many) products (many) ─── (1) locations
                       │
                       └──── (many) stock_transactions
                       │
                       └──── (many) purchase_order_items

suppliers (1) ───── (many) purchase_orders

purchase_orders (1) ──── (many) purchase_order_items

products (1) ────── (many) low_stock_alerts
```

## Key Design Patterns

### 1. Model-View-Controller (MVC)
- **Model:** Database queries in `/models/models.js`
- **View:** React components in `/components/`
- **Controller:** Business logic in `/controllers/controllers.js`

### 2. Service Layer Pattern
- `api.js` abstracts HTTP calls
- Components use services, not direct HTTP
- Centralized API management

### 3. Separation of Concerns
- Components handle UI only
- Controllers handle business logic
- Models handle data access
- Routes handle HTTP routing

### 4. RESTful API Design
- Standard HTTP methods (GET, POST, PUT, DELETE)
- Consistent URL structure (`/api/resource/:id`)
- Standard response format with success flag
- Proper HTTP status codes

## Security Measures

### Frontend
- Input validation on forms
- XSS protection via React escaping
- CORS headers validation

### Backend
- Parameterized queries (SQL injection protection)
- Input sanitization
- Proper error handling (no sensitive info exposed)
- CORS configured for specific origins
- Rate limiting ready
- Authentication/JWT ready

### Database
- Foreign key constraints
- Unique constraints
- Check constraints
- Audit logging table
- User roles table

## Performance Considerations

### Database
- Indexes on frequently queried columns
- Views for complex queries
- Connection pooling (10 connections)
- Prepared statements

### Frontend
- React component re-render optimization
- Lazy loading ready
- CSS optimization
- Image optimization ready

### API
- Pagination ready
- Search filtering
- Proper response compression
- CORS headers

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "product_id": 1,
    "name": "Product Name",
    ...
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

### HTTP Status Codes
- `200` - OK (GET, PUT)
- `201` - Created (POST)
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## Deployment Considerations

### Development
- Run frontend and backend separately
- Hot reload enabled
- Console logging enabled
- Development database

### Production
- Build frontend: `npm run build`
- Use production database
- Enable HTTPS
- Configure environment variables
- Add authentication
- Enable rate limiting
- Set up monitoring
- Regular backups

## Future Architectural Enhancements

1. **Microservices:** Split into separate services
2. **Message Queue:** Add job processing (RabbitMQ)
3. **Caching:** Redis for frequently accessed data
4. **GraphQL:** Alternative to REST API
5. **WebSockets:** Real-time notifications
6. **Docker:** Containerization
7. **Testing:** Unit and integration tests
8. **CI/CD:** Automated deployment pipeline

---

**Document Version:** 1.0
**Last Updated:** February 2026
