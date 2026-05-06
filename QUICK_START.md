# Quick Start Guide - JWT Security Implementation

## 🚀 Step-by-Step Setup

### Step 1: Install Dependencies
Open terminal in project folder and run:
```bash
cd C:\Users\mahityagi\Downloads\foodapp\foodapp
mvn clean install
```

This will download:
- Spring Security libraries
- JWT (jjwt) libraries
- All other dependencies

**Expected output:** BUILD SUCCESS

---

### Step 2: Update Database Passwords
Your existing users have plain text passwords. They need to be BCrypt hashed.

**Option A: Run SQL Script (Easiest)**
1. Open PostgreSQL (pgAdmin or command line)
2. Connect to `Restaurant` database
3. Run the file: `update_passwords.sql`

**Option B: Register New Users via API**
Skip this step and use the API to register new users (recommended for testing).

---

### Step 3: Start Application
```bash
mvn spring-boot:run
```

**Expected output:**
```
Started FoodAppApplication in X.XXX seconds
```

---

### Step 4: Test with Postman

#### Import Postman Collection
1. Open Postman
2. Click Import
3. Select file: `FoodApp_Postman_Collection.json`
4. Collection will be imported with all endpoints

#### Test Flow

**1. Register a New User (Owner)**
- Request: `POST http://localhost:8086/api/auth/register`
- Body:
```json
{
  "name": "test_owner",
  "password": "password123",
  "role": "owner"
}
```
- Click Send
- ✅ Expected: User created successfully

**2. Login**
- Request: `POST http://localhost:8086/api/auth/login`
- Body:
```json
{
  "name": "test_owner",
  "password": "password123"
}
```
- Click Send
- ✅ Expected Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "name": "test_owner",
  "role": "owner",
  "userId": 1
}
```
- **IMPORTANT:** Copy the `token` value

**3. Access Protected Endpoint**
- Request: `GET http://localhost:8086/restaurants`
- Go to Headers tab
- Add header:
  - Key: `Authorization`
  - Value: `Bearer YOUR_TOKEN_HERE` (paste the token you copied)
- Click Send
- ✅ Expected: List of restaurants

**4. Create Restaurant (Owner only)**
- Request: `POST http://localhost:8086/restaurants?ownerId=1`
- Headers:
  - `Authorization: Bearer YOUR_TOKEN`
  - `Content-Type: application/json`
- Body:
```json
{
  "name": "My Restaurant",
  "location": "123 Main St",
  "cuisine": "Italian",
  "rating": 4.5
}
```
- ✅ Expected: Restaurant created

**5. Test Authorization (Customer Cannot Create Restaurant)**
- Register a customer:
```json
{
  "name": "test_customer",
  "password": "password123",
  "role": "customer"
}
```
- Login with customer credentials
- Try to create restaurant with customer token
- ✅ Expected: **403 Forbidden** (Authorization works!)

---

### Step 5: Update Frontend

In your React frontend, update the login function:

**Before:**
```javascript
const response = await fetch('http://localhost:8086/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ name, password })
});
```

**After:**
```javascript
const response = await fetch('http://localhost:8086/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, password })
});

const data = await response.json();

// Store token
localStorage.setItem('token', data.token);
localStorage.setItem('userId', data.userId);
localStorage.setItem('role', data.role);
```

**For all other API calls:**
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:8086/restaurants', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
```

---

## 📋 Summary of Changes

### Files Created:
1. ✅ `JwtUtil.java` - JWT token management
2. ✅ `CustomUserDetailsService.java` - Load users for authentication
3. ✅ `JwtAuthenticationFilter.java` - Validate tokens on each request
4. ✅ `SecurityConfig.java` - Security rules and role-based access
5. ✅ `LoginRequest.java` - Login DTO
6. ✅ `LoginResponse.java` - Response with token
7. ✅ `JWT_SECURITY_GUIDE.md` - Detailed documentation
8. ✅ `update_passwords.sql` - SQL to update passwords
9. ✅ `FoodApp_Postman_Collection.json` - Postman tests

### Files Modified:
1. ✅ `pom.xml` - Added Spring Security & JWT dependencies
2. ✅ `application.properties` - Added JWT config
3. ✅ `AuthController.java` - Returns JWT token
4. ✅ `UserService.java` & `UserServiceImpl.java` - JWT authentication
5. ✅ `UserRepo.java` - Returns Optional
6. ✅ `UserController.java` - Removed duplicate endpoints

---

## 🔐 Security Rules Summary

| Endpoint | Customer | Owner | Public |
|----------|----------|-------|--------|
| POST /api/auth/login | ✅ | ✅ | ✅ |
| POST /api/auth/register | ✅ | ✅ | ✅ |
| GET /restaurants | ✅ | ✅ | ❌ |
| POST /restaurants | ❌ | ✅ | ❌ |
| GET /menu-items | ✅ | ✅ | ❌ |
| POST /menu-items | ❌ | ✅ | ❌ |
| POST /orders | ✅ | ❌ | ❌ |
| GET /orders | ✅ | ✅ | ❌ |
| PUT /orders | ❌ | ✅ | ❌ |

---

## ❓ Troubleshooting

**Error: "Cannot resolve symbol 'security'"**
- Run: `mvn clean install`
- Restart IDE

**Error: "Invalid username or password"**
- Check password in database is BCrypt hashed
- Or register new user via API

**Error: 403 Forbidden**
- Check Authorization header is present
- Check token format: `Bearer <token>`
- Check token is not expired (24 hours)

**Frontend CORS error**
- Check SecurityConfig allows your frontend URL
- Currently allowed: http://localhost:3000

---

## ✅ Testing Checklist

- [ ] Maven dependencies installed successfully
- [ ] Application starts without errors
- [ ] Can register new user (owner)
- [ ] Can register new user (customer)
- [ ] Owner login returns JWT token
- [ ] Customer login returns JWT token
- [ ] Owner can create restaurant (with token)
- [ ] Customer CANNOT create restaurant (403)
- [ ] Customer can create order (with token)
- [ ] Owner CANNOT create order (403)
- [ ] Both can view restaurants/menu items
- [ ] Swagger UI accessible at: http://localhost:8086/api-docs

---

## 🎯 Acceptance Criteria

✅ **All endpoints require JWT authentication**
- Public: Only /api/auth/** and /swagger**
- All other endpoints require valid JWT token

✅ **Role-based authorization enforced**
- Customer: Can view and order only
- Owner: Can manage restaurants/menus and view orders
- Proper 403 Forbidden when role doesn't have permission

---

**Need help?** Check `JWT_SECURITY_GUIDE.md` for detailed documentation.

