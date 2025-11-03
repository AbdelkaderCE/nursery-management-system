# Nursery Management System - Backend API

## Overview
This is a RESTful API backend for a Nursery Management System built with Node.js, Express, and MongoDB. The system manages users (admins, employees, parents) and children with role-based access control.

## Project Structure
```
backend/
├── config/         # Database configuration
├── controllers/    # Request handlers
├── middleware/     # Auth and role-based middleware
├── models/         # Mongoose schemas (User, Child)
├── routes/         # API route definitions
├── app.js          # Express app setup
└── server.js       # Server entry point
```

## Key Features
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Role-Based Access Control**: Three user roles (admin, parent, employee)
- **User Management**: CRUD operations for parents and employees
- **Child Management**: Track children with parent/employee assignments
- **API Endpoints**:
  - `/api/auth` - Registration, login, profile access
  - `/api/children` - Child management
  - `/api/parents` - Parent management (admin only)
  - `/api/employees` - Employee management (admin only)

## Technologies
- **Runtime**: Node.js 20
- **Framework**: Express 5.1.0
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcrypt for password hashing, CORS enabled

## Environment Variables
The application requires these environment variables in `backend/.env`:
- `PORT` - Server port (default: 3000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens

## Database
Currently configured to use MongoDB. The connection string is in `backend/.env`.

## Recent Changes
- **2025-11-03**: Project imported from GitHub and configured for Replit environment
  - Changed backend port from 5000 to 3000 (5000 reserved for frontends in Replit)
  - Installed Node.js 20 and MongoDB via system packages
  - Created .gitignore for Node.js projects
  - Created start.sh script to launch MongoDB and backend server
  - Set up workflow to run the backend server on port 3000
  - Created comprehensive README.md with API documentation
  - Tested and verified all functionality working correctly

## User Preferences
None specified yet.
