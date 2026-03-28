# Inventory Management System

A complete full-stack inventory management application built with React (Frontend) and Node.js/Express (Backend) with MySQL database.

## Project Structure

```
inventory-system/
├── client/                    # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API service layer
│   │   ├── App.jsx           # Main component
│   │   ├── main.jsx          # Entry point
│   │   └── App.css           # Styling
│   ├── index.html
│   └── package.json
│
├── server/                    # Backend (Node.js/Express)
│   ├── config/
│   │   └── db.js            # Database configuration
│   ├── controllers/
│   │   └── controllers.js    # Business logic handlers
│   ├── models/
│   │   └── models.js         # Database models & queries
│   ├── routes/
│   │   └── routes.js         # API routes & endpoints
│   ├── server.js             # Server entry point
│   ├── package.json
│   └── .env                  # Environment variables
│
├── database/
│   └── schema.sql           # MySQL schema & sample data
│
└── README.md
```

## Features

✅ **Product Management**
- Create, read, update, delete products
- Track asset tags, brands, models
- Manage product status (active, inactive, damaged, retired)
- Search products by name, brand, or asset tag

✅ **Stock Management**
- Monitor inventory quantities
- Set and track reorder levels
- Low stock alerts and notifications
- Record stock transactions (in, out, adjustment)

✅ **Category Management**
- Organize products by categories
- Add/remove categories
- View products per category

✅ **Location Management**
- Manage storage locations
- Organize by building and room
- Track product locations

✅ **Supplier Management**
- Maintain supplier information
- Track contact details
- Phone and email contacts

✅ **Responsive Dashboard**
- Real-time statistics
- Low stock alerts
- Recent items view
- Summary cards

## Tech Stack

### Frontend
- React 19.2.0
- Vite 7.3.1
- Axios (for API calls)
- CSS3 (responsive design)

### Backend
- Node.js
- Express.js 4.18.2
- MySQL2 3.6.0
- CORS enabled
- Environment variables with dotenv

### Database
- MySQL 8.0+
- Relational schema with foreign keys
- Audit logging support
- Views for common queries

## Installation & Setup

### Prerequisites
- Node.js v16+ and npm
- MySQL Server 8.0+
- Git

### Backend Setup

1. Navigate to server directory:
```bash
cd server
npm install
```

2. Create MySQL database:
```bash
mysql -u root -p < ../database/schema.sql
```

3. Configure environment variables (`.env`):
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=inventory_system
NODE_ENV=development
PORT=5000
```

4. Start server:
```bash
npm run dev      # Development with nodemon
npm start        # Production
```

Server runs on: `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd ..
npm install
npm install axios
```

2. Configure environment variables (`.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

## API Endpoints

### Products
```
GET    /api/products              - Get all products
GET    /api/products/:id          - Get product by ID
GET    /api/products/search       - Search products
GET    /api/products/low-stock    - Get low stock items
POST   /api/products              - Create product
PUT    /api/products/:id          - Update product
DELETE /api/products/:id          - Delete product
```

### Categories
```
GET    /api/categories            - Get all categories
GET    /api/categories/:id        - Get category by ID
POST   /api/categories            - Create category
PUT    /api/categories/:id        - Update category
DELETE /api/categories/:id        - Delete category
```

### Locations
```
GET    /api/locations             - Get all locations
GET    /api/locations/:id         - Get location by ID
POST   /api/locations             - Create location
PUT    /api/locations/:id         - Update location
DELETE /api/locations/:id         - Delete location
```

### Suppliers
```
GET    /api/suppliers             - Get all suppliers
GET    /api/suppliers/:id         - Get supplier by ID
POST   /api/suppliers             - Create supplier
PUT    /api/suppliers/:id         - Update supplier
DELETE /api/suppliers/:id         - Delete supplier
```

### Stock Transactions
```
POST   /api/transactions          - Record transaction
GET    /api/transactions          - Get all transactions
GET    /api/transactions/product/:productId - Get product transactions
```

## Database Schema

### Core Tables
- **users** - User accounts and roles
- **products** - Inventory items
- **categories** - Product categories
- **locations** - Storage locations
- **suppliers** - Supplier information
- **stock_transactions** - Stock movement history
- **purchase_orders** - Purchase order management
- **low_stock_alerts** - Low stock notifications
- **audit_logs** - System audit trail

## Usage

### Adding a Product
1. Navigate to "Add Product" page
2. Fill in asset tag, name, category, location
3. Set initial quantity and reorder level
4. Submit form

### Managing Stock
1. Go to "Stock Management" page
2. View all items and current quantities
3. Adjust quantities as needed
4. Add transaction notes
5. Apply changes

### Viewing Low Stock Items
1. Dashboard shows low stock alerts
2. Go to "Stock Management" for detailed view
3. Products highlighted in red need restocking

## Sample Data

The database includes sample data:
- 5 Categories (Computers, Monitors, Peripherals, etc.)
- 5 Locations (Office A, Office B, Warehouse, etc.)
- 3 Suppliers with contact info
- 5 Sample products with stock levels

## Error Handling

- API returns JSON responses with `success` boolean
- Error messages included in responses
- Proper HTTP status codes (200, 201, 400, 404, 500)
- Client-side validation for forms
- Server-side validation for API requests

## Security Considerations

- CORS enabled for frontend origin only
- Input validation on both sides
- SQL injection protection via parameterized queries
- Ready for authentication implementation
- Tables for user roles and audit logging

## Future Enhancements

- [ ] User authentication & JWT
- [ ] Role-based access control (RBAC)
- [ ] Purchase order management
- [ ] Supplier order integration
- [ ] Advanced reporting & analytics
- [ ] Barcode/QR code scanning
- [ ] Email notifications for low stock
- [ ] Data export (CSV, PDF)
- [ ] Mobile app version

## Development Notes

### Adding New Features
1. Create model in `server/models/models.js`
2. Create controller in `server/controllers/controllers.js`
3. Add routes in `server/routes/routes.js`
4. Create API service in `src/services/api.js`
5. Build React component in `src/components/`

### Testing API
Use tools like Postman or Thunder Client:
```
Base URL: http://localhost:5000/api
Headers: Content-Type: application/json
```

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check `.env` credentials
- Verify database exists

### CORS Errors
- Check frontend URL in `server.js` cors config
- Ensure server is running on port 5000

### API Not Responding
- Verify server is running
- Check network tab in browser DevTools
- Review server console for errors

## Contributors

- Development Team
- Created: February 2026
- Version: 1.0.0

## License

MIT License - Free to use and modify

## Support

For issues or questions, please refer to the documentation or create an issue in the repository.

---

**Built with ❤️ for Inventory Management**
