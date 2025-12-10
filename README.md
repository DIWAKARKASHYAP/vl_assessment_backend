# B2B Marketplace Backend

A comprehensive Express.js + MongoDB backend for a B2B marketplace platform where companies can act as suppliers or buyers, create resource listings, and manage purchase requests.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [API Documentation](#api-documentation)
- [User Workflows](#user-workflows)
- [Data Models](#data-models)
- [Error Handling](#error-handling)
- [Testing](#testing)

---

## ✨ Features

### Authentication & Authorization
- User registration (signup) with role selection
- Email-based login with JWT tokens
- Role-based access control (Buyer/Supplier)
- Token expiration (7 days)

### Supplier Features
- Create and manage resource listings
- Support for fixed-price and RFQ-only pricing modes
- Edit and view own listings
- Receive and process purchase requests
- Accept or reject incoming requests

### Buyer Features
- Browse all active listings
- Filter listings by category
- View pricing for fixed-price items
- Submit purchase requests
- Track request status
- Request quotes for RFQ-only items

### Listing Management
- Multiple categories (raw_material, service, other)
- Various units (kg, ton, litre, piece, meter)
- Quantity tracking and validation
- Location-based listings
- Active/inactive status

---

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JsonWebToken)
- **Password Hashing**: bcrypt
- **Environment Management**: dotenv
- **CORS**: Enabled for cross-origin requests

---

## 📁 Project Structure

```
project-root/
├── db.js                          # MongoDB connection
├── models/
│   ├── User.js                   # User schema (buyer/supplier)
│   ├── Listing.js                # Product/service listings
│   └── Request.js                # Purchase requests
├── controllers/
│   ├── authController.js         # Auth logic
│   ├── listingController.js      # Listing operations
│   └── requestController.js      # Request management
├── middleware/
│   └── auth.js                   # JWT verification & role check
├── server.js                      # Main application file
├── .env                          # Environment variables
└── package.json                  # Dependencies
```

---

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Steps

1. **Clone/Download the project**
   ```bash
   cd b2b-marketplace-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file in the root directory**
   ```env
   MONGODB_URI=mongodb://localhost:27017/b2b_marketplace
   JWT_SECRET=your_super_secret_key_change_in_production
   PORT=5000
   ```

4. **Ensure MongoDB is running**
   - For local MongoDB: `mongod`
   - For MongoDB Atlas: Use connection string in `.env`

5. **Start the server**
   ```bash
   npm start        # Production
   npm run dev      # Development (with nodemon)
   ```

6. **Verify the server**
   ```bash
   curl http://localhost:5000/api/health
   ```

---

## ⚙️ Environment Setup

Create a `.env` file with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/b2b_marketplace

# JWT Secret (use a strong random string)
JWT_SECRET=your_random_secret_key_at_least_32_characters_long

# Server Port
PORT=5000

# Optional: Node environment
NODE_ENV=development
```

**Important**: Change `JWT_SECRET` in production to a strong, unique value.

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Header
```
Authorization: Bearer <JWT_TOKEN>
```

---

### 1️⃣ Authentication Endpoints

#### Signup
- **Endpoint**: `POST /auth/signup`
- **No Auth Required**
- **Body**:
  ```json
  {
    "username": "john_supplier",
    "email": "john@company.com",
    "password": "securepassword123",
    "role": "supplier",
    "company_name": "ABC Manufacturing"
  }
  ```
- **Role Options**: `"supplier"` or `"buyer"`
- **Response**: JWT token + user details

#### Login
- **Endpoint**: `POST /auth/login`
- **No Auth Required**
- **Body**:
  ```json
  {
    "email": "john@company.com",
    "password": "securepassword123"
  }
  ```
- **Response**: JWT token + user details

---

### 2️⃣ Listing Endpoints (Supplier)

#### Create Listing (Fixed Price)
- **Endpoint**: `POST /listings`
- **Auth Required**: Yes (Supplier role)
- **Body**:
  ```json
  {
    "category": "raw_material",
    "name": "Steel Bars Grade A",
    "description": "High-quality construction steel",
    "quantity_available": 1000,
    "unit": "kg",
    "location_country": "India",
    "pricing_mode": "fixed",
    "unit_price": 50.99
  }
  ```
- **Category Options**: `"raw_material"`, `"service"`, `"other"`
- **Unit Options**: `"kg"`, `"ton"`, `"litre"`, `"piece"`, `"meter"`

#### Create Listing (RFQ Only)
- **Endpoint**: `POST /listings`
- **Auth Required**: Yes (Supplier role)
- **Body**:
  ```json
  {
    "category": "service",
    "name": "Consulting Services",
    "description": "Expert consultation for manufacturing",
    "quantity_available": 100,
    "unit": "piece",
    "location_country": "USA",
    "pricing_mode": "rfq_only"
  }
  ```
- **Note**: No `unit_price` required for RFQ mode

#### Get My Listings
- **Endpoint**: `GET /listings/my-listings`
- **Auth Required**: Yes (Supplier role)
- **Response**: Array of supplier's listings

#### Update Listing
- **Endpoint**: `PUT /listings/:id`
- **Auth Required**: Yes (Supplier role)
- **Body**: Any fields to update
  ```json
  {
    "quantity_available": 500,
    "unit_price": 55.50
  }
  ```

---

### 3️⃣ Listing Endpoints (Buyer)

#### Browse All Active Listings
- **Endpoint**: `GET /listings`
- **Auth Required**: Yes (Buyer role)
- **Response**: Array of all active listings with supplier details

#### Filter by Category
- **Endpoint**: `GET /listings?category=raw_material`
- **Auth Required**: Yes (Buyer role)
- **Category**: `"raw_material"`, `"service"`, `"other"`
- **Response**: Filtered listings

---

### 4️⃣ Request Endpoints (Buyer)

#### Create Purchase Request
- **Endpoint**: `POST /requests`
- **Auth Required**: Yes (Buyer role)
- **Body**:
  ```json
  {
    "listing_id": "123abc...",
    "requested_quantity": 100,
    "message": "Need delivery by March 2025"
  }
  ```
- **Response**: Request object with `"pending"` status

#### Get My Requests
- **Endpoint**: `GET /requests/my-requests`
- **Auth Required**: Yes (Buyer role)
- **Response**: Array of buyer's requests with listing & supplier details

---

### 5️⃣ Request Endpoints (Supplier)

#### Get Incoming Requests
- **Endpoint**: `GET /requests/incoming`
- **Auth Required**: Yes (Supplier role)
- **Response**: Array of requests for supplier's listings with buyer details

#### Update Request Status
- **Endpoint**: `PUT /requests/:id/status`
- **Auth Required**: Yes (Supplier role)
- **Body**:
  ```json
  {
    "status": "accepted"
  }
  ```
- **Status Options**: `"pending"`, `"accepted"`, `"rejected"`
- **Response**: Updated request object

---

## 🔄 User Workflows

### Workflow 1: Supplier Creates Fixed-Price Listing

1. Supplier signs up with `role: "supplier"`
2. Creates listing with `pricing_mode: "fixed"` and `unit_price`
3. Listing appears in buyer's browse view with price visible
4. Buyers can see and purchase directly

### Workflow 2: Supplier Creates RFQ-Only Listing

1. Supplier signs up with `role: "supplier"`
2. Creates listing with `pricing_mode: "rfq_only"` (no unit_price)
3. Listing appears in buyer's browse view without price
4. Buyers request quotes by submitting requests with quantity

### Workflow 3: Buyer Browses and Purchases

1. Buyer signs up with `role: "buyer"`
2. Browses listings (GET /listings)
3. For fixed-price: Enters quantity and submits request
4. For RFQ: Submits request with quantity and message
5. Tracks request status via GET /requests/my-requests

### Workflow 4: Supplier Manages Requests

1. Supplier views incoming requests (GET /requests/incoming)
2. Reviews buyer details, quantity, and message
3. Accepts request (status → "accepted") or rejects (status → "rejected")
4. Buyer sees updated status

---

## 📊 Data Models

### User Schema
```javascript
{
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  role: String ("buyer" | "supplier"),
  company_name: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Listing Schema
```javascript
{
  supplier_id: ObjectId (ref: User),
  category: String ("raw_material" | "service" | "other"),
  name: String,
  description: String,
  quantity_available: Number,
  unit: String ("kg" | "ton" | "litre" | "piece" | "meter"),
  location_country: String,
  pricing_mode: String ("fixed" | "rfq_only"),
  unit_price: Number (required if pricing_mode = "fixed"),
  is_active: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Request Schema
```javascript
{
  listing_id: ObjectId (ref: Listing),
  buyer_id: ObjectId (ref: User),
  supplier_id: ObjectId (ref: User),
  requested_quantity: Number,
  message: String (optional),
  status: String ("pending" | "accepted" | "rejected"),
  createdAt: Date,
  updatedAt: Date
}
```

---

## ❌ Error Handling

The API returns consistent error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "All fields are required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Insufficient permissions."
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Listing not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "Username or email already exists"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error message details"
}
```

---

## 🧪 Testing

### Using Postman

1. **Import Payloads**: Use the provided API payloads document
2. **Setup Collection**: Create a Postman collection with all endpoints
3. **Store Token**: After signup/login, store the token in a Postman variable:
   ```
   Token: {{jwt_token}}
   Authorization Header: Bearer {{jwt_token}}
   ```

### Quick Test Sequence

```
1. POST /auth/signup (Supplier)
2. POST /auth/signup (Buyer)
3. POST /listings (Supplier) - Fixed price
4. POST /listings (Supplier) - RFQ only
5. GET /listings (Buyer) - Browse all
6. GET /listings?category=raw_material (Buyer) - Filter
7. POST /requests (Buyer) - Request fixed-price item
8. POST /requests (Buyer) - Request RFQ item
9. GET /requests/incoming (Supplier) - View requests
10. PUT /requests/:id/status (Supplier) - Accept/Reject
11. GET /requests/my-requests (Buyer) - Track requests
```

### Using cURL

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"pass123","role":"supplier","company_name":"Test Co"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"pass123"}'

# Create Listing (replace TOKEN)
curl -X POST http://localhost:5000/api/listings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"category":"raw_material","name":"Steel","description":"High quality","quantity_available":1000,"unit":"kg","location_country":"India","pricing_mode":"fixed","unit_price":50}'
```

---

## 🔐 Security Notes

1. **JWT Secret**: Change in production to a strong random string
2. **Password Hashing**: Passwords are hashed with bcrypt before storage
3. **Role Validation**: Each endpoint validates user role
4. **Ownership Check**: Users can only edit their own listings/requests
5. **CORS**: Enabled for frontend integration

---

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "mongoose": "^7.0.0",
  "bcrypt": "^5.1.0",
  "jsonwebtoken": "^9.0.0",
  "cors": "^2.8.5",
  "dotenv": "^16.0.3"
}
```

---

## 🚦 Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Server Error |

---

## 📞 Support

For issues or questions:
1. Check error message in response
2. Verify JWT token is valid
3. Ensure user has correct role for endpoint
4. Verify MongoDB is running
5. Check environment variables in `.env`

---

## 📝 License

This project is provided as-is for educational purposes.

---

## ✅ Checklist for Deployment

- [ ] Change `JWT_SECRET` in `.env`
- [ ] Update `MONGODB_URI` to production database
- [ ] Enable HTTPS for production
- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS for frontend domain
- [ ] Add request validation/sanitization
- [ ] Setup logging and monitoring
- [ ] Test all endpoints with real data
- [ ] Setup CI/CD pipeline
- [ ] Document API in OpenAPI/Swagger format
