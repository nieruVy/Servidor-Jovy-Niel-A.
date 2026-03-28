# System Design Alignment Update

## Overview
Updated the Hardware Stock Control System to match the provided ER diagram and Use Case diagram, conforming to the exact database structure and functionality requirements for the February 2026 midterm project.

## Key Changes

### 1. Database Schema Updates (database/schema.sql)

**Table Renaming:**
- `products` → `hardware` - Now properly represents inventory items as hardware

**New Table Structure:**
- **hardware** - Hardware items with asset_tag, name, brand, model, category, location, status, purchase_date
- **stock** - Separate table for inventory levels (quantity, reorder_level) - now a 1:1 relationship with hardware
- **issue** - New table for hardware loans/checkouts with issue_date, return_date, issued_to
- **purchase** - Purchase orders (supplier, date, cost)
- **stock_transactions** - Audit trail for all stock movements
- **low_stock_alerts** - Alert system for inventory below reorder level
- **audit_logs** - System audit trail for compliance

**Key Relationships per ER Diagram:**
- HARDWARE → CATEGORY (categorizes)
- HARDWARE → LOCATION (stores)
- HARDWARE → STOCK (has) - 1:1 relationship
- HARDWARE → ISSUE (issued_in)
- HARDWARE → PURCHASE (supplies)
- SUPPLIER → PURCHASE (supplies)

### 2. Backend Model Updates (server/models/models.js)

**Renamed Models:**
- `productModel` → `hardwareModel`

**New Models:**
- `stockModel` - Manages inventory levels separately from hardware details
- `issueModel` - Handles hardware loans/checkouts

**Model Methods Added:**
- `hardwareModel.getLowStock()` - Identify items below reorder level
- `stockModel.updateQuantity()` - Update stock quantity
- `stockModel.updateReorderLevel()` - Adjust reorder level
- `issueModel.create()` - Issue hardware to user
- `issueModel.recordReturn()` - Record hardware return
- `issueModel.getCurrentlyIssued()` - View active loans

### 3. Backend Controller Updates (server/controllers/controllers.js)

**Renamed Controllers:**
- `productController` → `hardwareController`

**New Controllers:**
- `stockController` - Full CRUD for stock management
- `issueController` - Full CRUD for hardware issue/loan management

**Controller Endpoints:**
- Hardware: GET all/by-id, POST create, PUT update, DELETE
- Stock: GET all/by-hardware, PUT quantity/reorder-level
- Issue: GET all/by-id/current, POST create, PUT record-return, DELETE

### 4. Backend Routes Update (server/routes/routes.js)

**Route Changes:**
- `/api/products` → `/api/hardware` (all CRUD operations)
- New: `/api/stock` (inventory levels)
- New: `/api/issues` (hardware loans)

**Full Route List:**
```
Hardware:
  GET    /api/hardware
  GET    /api/hardware/:id
  GET    /api/hardware/search?query=...
  GET    /api/hardware/low-stock
  POST   /api/hardware
  PUT    /api/hardware/:id
  DELETE /api/hardware/:id

Stock:
  GET    /api/stock
  GET    /api/stock/:hardwareId
  PUT    /api/stock/:hardwareId/quantity
  PUT    /api/stock/:hardwareId/reorder-level

Issue (Loans):
  GET    /api/issues
  GET    /api/issues/:id
  GET    /api/issues/current
  GET    /api/issues/hardware/:hardwareId
  POST   /api/issues
  PUT    /api/issues/:id/return
  DELETE /api/issues/:id

Categories, Locations, Suppliers: (unchanged)
Transactions: Updated to use hardware_id instead of product_id
```

### 5. Frontend API Service Updates (src/services/api.js)

**API Changes:**
- `productAPI` → `hardwareAPI`
- Added `stockAPI` for inventory level management
- Added `issueAPI` for hardware loan management
- Updated all endpoints to use `/hardware` instead of `/products`
- Updated transaction endpoints to use `hardwareId`

### 6. Frontend Components

**New Component:**
- `IssueManagement.jsx` - Manage hardware loans with:
  - Issue hardware to users
  - Track currently issued items
  - Record returns
  - View loan history
  - Filter by hardware item
  - Auto-calculate loan duration

**Updated Components:**
- `App.jsx` - Added Issue Management page, renamed title to "Hardware Stock Control System"
- Navigation menu updated to show "Issue Management" tab

### 7. Database Views

Created three views for common queries:

**low_stock_items** - Lists all hardware below reorder level
```sql
SELECT hardware details, stock levels, calculated shortage
FROM hardware JOIN stock WHERE quantity ≤ reorder_level
```

**inventory_summary** - Summary by category
```sql
SELECT category, total_items, total_quantity, total_reorder_level
GROUP BY category
```

**issued_hardware** - Currently issued items with status
```sql
SELECT issue details, hardware info, calculated status
WHERE return_date IS NULL
```

## Sample Data

Database comes pre-populated with:
- 4 users (admin, warehouse_staff, manager, supplier)
- 5 categories (Computers, Monitors, Peripherals, Printers, Network Equipment)
- 5 locations (Office A, Office B, Warehouse, Server Room, Conference Room)
- 3 suppliers (Tech Solutions Inc., Hardware Supplies Ltd., Global Tech Distributors)
- 7 hardware items (with asset tags HW-001 through HW-007)
- 7 stock records (matching hardware items)
- 3 purchase orders
- 3 issue records (hardware loans)

## Data Model Alignment

**ER Diagram Conformance:**
✅ SUPPLIER table - Defined, with sample data
✅ PURCHASE table - Defined, properly related to SUPPLIER
✅ CATEGORY table - Defined, properly related to HARDWARE
✅ HARDWARE table - Defined, replaces old PRODUCTS
✅ LOCATION table - Defined, properly related to HARDWARE
✅ STOCK table - Defined, 1:1 with HARDWARE
✅ ISSUE table - Defined, tracks hardware loans with issue_date, return_date, issued_to

**Use Case Support:**
✅ Record Incoming Stock - Via stock_transactions with "in" type
✅ Record Outgoing Stock - Via stock_transactions with "out" type + issue creation
✅ View Inventory Status - Via hardware + stock join query
✅ View Low Stock Alerts - Via low_stock_items view
✅ Hardware Loans - Via issue management system

## User Role Support

System now supports four user roles as per Use Case diagram:
- **Admin** - Full system access, configuration
- **Warehouse Staff** - Record stock in/out, issue hardware
- **Manager** - View reports, manage categories/locations/suppliers
- **Supplier** - View purchase orders, update delivery status

## Migration Path for Existing Data

If migrating from old system:
```sql
-- Insert hardware from old products
INSERT INTO hardware (asset_tag, name, brand, model, category_id, location_id, status, purchase_date)
SELECT asset_tag, name, brand, model, category_id, location_id, status, purchase_date FROM products;

-- Insert stock levels from old products
INSERT INTO stock (hardware_id, quantity, reorder_level)
SELECT hardware_id, quantity, reorder_level FROM products;

-- Delete old products table after migration
DROP TABLE IF EXISTS products;
```

## API Response Format

All endpoints follow standard format:
```json
{
  "success": true/false,
  "message": "descriptive message",
  "data": { /* response data */ }
}
```

## Testing Checklist

- [ ] Create hardware item (auto-creates stock record)
- [ ] List all hardware with stock info
- [ ] Search hardware by asset_tag/name/brand
- [ ] View low stock items
- [ ] Issue hardware to user
- [ ] Record hardware return
- [ ] View currently issued hardware
- [ ] Update stock quantity
- [ ] Update reorder level
- [ ] View loan history
- [ ] Transaction audit trail

## Files Modified

Backend:
- ✅ database/schema.sql - Complete redesign
- ✅ server/models/models.js - Renamed + new models
- ✅ server/controllers/controllers.js - Renamed + new controllers
- ✅ server/routes/routes.js - Updated endpoints

Frontend:
- ✅ src/services/api.js - Updated API definitions
- ✅ src/components/IssueManagement.jsx - New component
- ✅ src/App.jsx - Added Issue Management page

## Benefits of New Structure

1. **Separation of Concerns** - Hardware details separate from stock levels
2. **Better Audit Trail** - stock_transactions table for compliance
3. **Hardware Tracking** - Issue table enables loan management
4. **Scalability** - Structure supports future features like maintenance logs
5. **Compliance** - Audit logs meet documentation requirements
6. **ER Diagram Alignment** - Matches design specifications exactly

## Next Steps for Production

1. Test all API endpoints
2. Implement authentication/authorization
3. Add input validation on frontend
4. Add error handling and logging
5. Implement API rate limiting
6. Set up database backups
7. Deploy to production environment
