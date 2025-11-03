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

## API Endpoints Overview

The API provides comprehensive endpoints organized into the following categories:
- **Authentication** - User registration, login, and profile management
- **Children** - Child management and profiles
- **Parents** - Parent management (admin only)
- **Employees** - Employee management (admin only)
- **Attendance** - Check-in/check-out tracking
- **Activities** - Daily activity logging
- **Billing** - Invoices and payments
- **Reports** - Analytics and report generation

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

### Attendance Management (`/api/attendance`)

#### Check-in a child (Employee only)
```http
POST /api/attendance/check-in
Authorization: Bearer <employee-token>
Content-Type: application/json

{
  "child": "<child-id>",
  "checkInTime": "2024-01-15T08:30:00Z",
  "notes": "Arrived happy and well-rested"
}
```

#### Check-out a child (Employee only)
```http
PATCH /api/attendance/:id/check-out
Authorization: Bearer <employee-token>
Content-Type: application/json

{
  "checkOutTime": "2024-01-15T17:00:00Z",
  "notes": "Had a great day!"
}
```

#### Get today's attendance
```http
GET /api/attendance/today
Authorization: Bearer <token>
```

#### Get attendance by child
```http
GET /api/attendance/child/:childId?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>
```

#### Get attendance by date
```http
GET /api/attendance/date/:date
Authorization: Bearer <token>
```

#### Update attendance record (Employee only)
```http
PATCH /api/attendance/:id
Authorization: Bearer <employee-token>
Content-Type: application/json

{
  "status": "late",
  "notes": "Arrived at 9:30 AM"
}
```

#### Delete attendance record (Admin only)
```http
DELETE /api/attendance/:id
Authorization: Bearer <admin-token>
```

### Activities Management (`/api/activities`)

#### Log an activity (Employee only)
```http
POST /api/activities
Authorization: Bearer <employee-token>
Content-Type: application/json

{
  "child": "<child-id>",
  "activityType": "meal",
  "title": "Lunch Time",
  "description": "Ate all vegetables and fruits",
  "time": "2024-01-15T12:00:00Z",
  "duration": 30,
  "photos": ["url1", "url2"],
  "notes": "Great appetite today",
  "tags": ["healthy-eating", "vegetables"]
}
```

**Activity Types**: `meal`, `nap`, `diaper-change`, `learning`, `play`, `outdoor`, `medication`, `incident`, `milestone`, `other`

#### Get all activities
```http
GET /api/activities?child=<id>&employee=<id>&activityType=meal&startDate=2024-01-01&page=1&limit=20
Authorization: Bearer <token>
```

#### Get activity types
```http
GET /api/activities/types
Authorization: Bearer <token>
```

#### Get my activities (Employee only)
```http
GET /api/activities/my-activities?startDate=2024-01-01&page=1&limit=20
Authorization: Bearer <employee-token>
```

#### Get activities by child
```http
GET /api/activities/child/:childId?activityType=meal&startDate=2024-01-01&page=1&limit=20
Authorization: Bearer <token>
```

#### Get activity by ID
```http
GET /api/activities/:id
Authorization: Bearer <token>
```

#### Update activity
```http
PATCH /api/activities/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Activity",
  "description": "Updated description",
  "notes": "Additional notes"
}
```

#### Delete activity
```http
DELETE /api/activities/:id
Authorization: Bearer <token>
```

### Billing Management (`/api/billing`)

#### Create invoice (Admin only)
```http
POST /api/billing/invoices
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "parent": "<parent-id>",
  "child": "<child-id>",
  "items": [
    {
      "description": "Monthly Tuition",
      "quantity": 1,
      "unitPrice": 1200,
      "amount": 1200
    },
    {
      "description": "Meal Plan",
      "quantity": 1,
      "unitPrice": 200,
      "amount": 200
    }
  ],
  "discount": 50,
  "notes": "Early payment discount applied",
  "billingPeriod": {
    "startDate": "2024-01-01",
    "endDate": "2024-01-31"
  }
}
```

#### Get all invoices
```http
GET /api/billing/invoices?status=sent&parent=<parent-id>
Authorization: Bearer <token>
```

**Invoice Status**: `draft`, `sent`, `paid`, `overdue`, `cancelled`

#### Get invoice by ID
```http
GET /api/billing/invoices/:id
Authorization: Bearer <token>
```

#### Update invoice (Admin only)
```http
PATCH /api/billing/invoices/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "status": "sent",
  "dueDate": "2024-02-15",
  "notes": "Payment due in 15 days"
}
```

#### Send invoice (Admin only)
```http
POST /api/billing/invoices/:id/send
Authorization: Bearer <admin-token>
```

#### Delete invoice (Admin only)
```http
DELETE /api/billing/invoices/:id
Authorization: Bearer <admin-token>
```

#### Record payment (Admin only)
```http
POST /api/billing/payments
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "invoice": "<invoice-id>",
  "parent": "<parent-id>",
  "amount": 1350,
  "paymentMethod": "credit-card",
  "transactionId": "TXN123456",
  "notes": "Paid via Stripe"
}
```

**Payment Methods**: `cash`, `credit-card`, `debit-card`, `bank-transfer`, `check`

#### Get all payments
```http
GET /api/billing/payments?parent=<parent-id>&status=completed
Authorization: Bearer <token>
```

#### Get payment by ID
```http
GET /api/billing/payments/:id
Authorization: Bearer <token>
```

### Reports & Analytics (`/api/reports`)

#### Get dashboard statistics
```http
GET /api/reports/dashboard
Authorization: Bearer <token>
```

Returns:
```json
{
  "totalChildren": 45,
  "totalParents": 50,
  "totalEmployees": 12,
  "todayAttendance": 42,
  "monthlyRevenue": 54000,
  "pendingInvoices": 8
}
```

#### Get attendance report
```http
GET /api/reports/attendance?period=month
GET /api/reports/attendance?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>
```

**Periods**: `today`, `week`, `month`, `year`

#### Get activity report
```http
GET /api/reports/activities?period=week&childId=<child-id>
Authorization: Bearer <token>
```

#### Get financial report (Admin only)
```http
GET /api/reports/financial?period=month
Authorization: Bearer <admin-token>
```

#### Get child report
```http
GET /api/reports/child/:childId
Authorization: Bearer <token>
```

Returns comprehensive child information including:
- Child details
- Last 30 days attendance
- Recent activities (last 20)
- Recent invoices (last 5)

#### Generate custom report (Admin only)
```http
POST /api/reports/custom
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "reportType": "attendance",
  "startDate": "2024-01-01",
  "endDate": "2024-01-31",
  "filters": {
    "childId": "<child-id>"
  }
}
```

**Report Types**: `attendance`, `activity`, `financial`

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
