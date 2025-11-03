# Nursery Management System - Backend API

A RESTful API backend for managing a nursery/daycare facility with role-based access control.

## Features

- **User Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **Role-Based Access Control**: Three user roles (admin, parent, employee)
- **User Management**: Create, read, update, and delete parents and employees
- **Child Management**: Track children with parent/employee assignments, medical notes, and allergies
- **RESTful API**: Clean, organized API endpoints with proper HTTP methods

## Technology Stack

- **Node.js 20** - JavaScript runtime
- **Express 5.1** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing

## Getting Started

### Prerequisites

The project is configured to run on Replit with all dependencies pre-installed:
- Node.js 20
- MongoDB
- All npm packages

### Running the Application

The backend server runs automatically. It starts MongoDB and the Express server on port 3000.

You can also restart it manually using the Run button or by executing:
```bash
./start.sh
```

### Testing the API

The API is accessible at `http://localhost:3000` (internally) or through the Replit domain for external access.

Test the root endpoint:
```bash
curl http://localhost:3000/
```

## API Endpoints

### Authentication (`/api/auth`)

#### Register a new user
```http
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "role": "parent"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword"
}
```

#### Get Profile (Authenticated)
```http
GET /api/auth/profile
Authorization: Bearer <your-jwt-token>
```

#### Role-Specific Routes
- `GET /api/auth/admin/data` - Admin only
- `GET /api/auth/employee/data` - Employee only
- `GET /api/auth/parent/data` - Parent only

### Children Management (`/api/children`)

#### Add a child (Admin/Employee)
```http
POST /api/children
Authorization: Bearer <admin-or-employee-token>
Content-Type: application/json

{
  "firstName": "Emma",
  "lastName": "Smith",
  "dateOfBirth": "2020-05-15",
  "gender": "female",
  "group": "Toddler",
  "allergies": "Peanuts",
  "medicalNotes": "Carries EpiPen",
  "parent": "<parent-user-id>",
  "assignedEmployee": "<employee-user-id>",
  "status": "active"
}
```

#### Get all children (Admin/Employee)
```http
GET /api/children
Authorization: Bearer <admin-or-employee-token>
```

#### Get my children (Parent)
```http
GET /api/children/my-children
Authorization: Bearer <parent-token>
```

#### Update a child
```http
PUT /api/children/:id
Authorization: Bearer <admin-or-employee-token>
Content-Type: application/json

{
  "group": "Preschool",
  "medicalNotes": "Updated medical information"
}
```

#### Delete a child
```http
DELETE /api/children/:id
Authorization: Bearer <admin-or-employee-token>
```

### Parents Management (`/api/parents`) - Admin Only

#### Get all parents
```http
GET /api/parents
Authorization: Bearer <admin-token>
```

#### Get parent by ID (with children)
```http
GET /api/parents/:id
Authorization: Bearer <admin-token>
```

#### Update parent
```http
PUT /api/parents/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "firstName": "Updated",
  "lastName": "Name"
}
```

#### Delete parent
```http
DELETE /api/parents/:id
Authorization: Bearer <admin-token>
```

### Employees Management (`/api/employees`) - Admin Only

#### Get all employees
```http
GET /api/employees
Authorization: Bearer <admin-token>
```

#### Get employee by ID (with assigned children)
```http
GET /api/employees/:id
Authorization: Bearer <admin-token>
```

#### Update employee
```http
PUT /api/employees/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "firstName": "Updated",
  "lastName": "Name"
}
```

#### Delete employee
```http
DELETE /api/employees/:id
Authorization: Bearer <admin-token>
```

## User Roles

### Admin
- Full access to all endpoints
- Manage parents, employees, and children
- View all data in the system

### Employee
- Manage children (add, view, update, delete)
- View all children and their information
- Cannot manage other users

### Parent
- View their own children only
- Cannot modify children or access other users' data

## Data Models

### User
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  role: "admin" | "parent" | "employee",
  createdAt: Date,
  updatedAt: Date
}
```

### Child
```javascript
{
  firstName: String,
  lastName: String,
  dateOfBirth: Date,
  gender: "male" | "female",
  group: String,
  allergies: String,
  medicalNotes: String,
  parent: ObjectId (ref: User),
  assignedEmployee: ObjectId (ref: User),
  status: "active" | "pending" | "finished",
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

The application uses the following environment variables (configured in `backend/.env`):

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/nursery_db
JWT_SECRET=supersecretkey
```

**Note**: In production, always use a strong, unique JWT secret.

## Project Structure

```
.
├── backend/
│   ├── config/
│   │   └── database.js        # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   ├── childController.js  # Child management
│   │   ├── employeeController.js
│   │   └── parentController.js
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT verification
│   │   └── roleMiddleware.js   # Role-based access control
│   ├── models/
│   │   ├── Child.js            # Child schema
│   │   └── User.js             # User schema
│   ├── routes/
│   │   ├── auth.js
│   │   ├── children.js
│   │   ├── employees.js
│   │   └── parents.js
│   ├── app.js                  # Express app setup
│   ├── server.js               # Server entry point
│   └── package.json
├── start.sh                    # Startup script (MongoDB + Node)
└── README.md
```

## Error Handling

The API returns appropriate HTTP status codes:

- `200 OK` - Successful request
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Missing or invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

Error responses include a `message` field with details:
```json
{
  "message": "Access denied ❌ — Admins only"
}
```

## Security

- Passwords are hashed using bcrypt before storage
- JWT tokens expire after 24 hours
- CORS is enabled for cross-origin requests
- Role-based middleware prevents unauthorized access

## Development

### Running in Development Mode

The server uses `nodemon` for development with auto-reload:
```bash
cd backend
npm run dev
```

### Installing Dependencies

Dependencies are already installed, but you can reinstall them:
```bash
cd backend
npm install
```

## MongoDB

MongoDB is automatically started by the `start.sh` script. Data is stored in `/home/runner/mongodb/data`.

To check MongoDB logs:
```bash
cat /home/runner/mongodb/mongod.log
```

## Support

For issues or questions, please check the application logs or contact the development team.
