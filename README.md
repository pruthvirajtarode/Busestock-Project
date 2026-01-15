# Bluestock Company Registration & Verification Module

## Project Overview

The Company Registration & Verification Module is a full-stack web application designed for companies to register, manage their profiles, and handle verification through a secure, scalable, and responsive interface. 

**Internship Assignment Submission for Bluestock Fintech**

---

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Environment Variables](#environment-variables)
- [Security Features](#security-features)
- [Future Enhancements](#future-enhancements)

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **Material-UI (MUI)** - Component library
- **React Hook Form** - Form validation
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **Firebase** - Authentication (Email/Password)
- **React Toastify** - Notifications

### Backend
- **Node.js 20.x LTS** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL 15** - Database
- **JWT (jsonwebtoken)** - Authentication tokens (90-day validity)
- **bcrypt** - Password hashing
- **express-validator** - Input validation
- **sanitize-html** - XSS protection
- **helmet** - Security headers
- **Cloudinary** - Image storage

---

## ✨ Features

### ✅ Completed Features

1. **User Authentication**
   - Email and password registration
   - Secure login with JWT tokens
   - Password hashing with bcrypt
   - Email verification
   - Mobile OTP verification
   - 90-day session validity

2. **Company Profile Management**
   - Multi-step registration form (4 steps)
   - Company information management
   - Profile and social links
   - Contact information
   - Image uploads (logo & banner via Cloudinary)

3. **Dashboard**
   - Premium sidebar navigation
   - Stats overview cards
   - Recent jobs listing
   - Quick actions panel
   - Company profile card

4. **Settings**
   - Personal information tab
   - Company profile editing
   - Social media links management
   - Account settings

5. **Security**
   - Input validation and sanitization
   - SQL injection protection
   - XSS protection
   - CORS configuration
   - Secure HTTP headers (helmet)
   - JWT-based authentication

6. **UI/UX**
   - Responsive design
   - Modern gradient effects
   - Smooth animations
   - Loading states
   - Error handling with toast notifications
   - Professional color scheme

---

## 🗄️ Database Schema

### Tables

**users**
```sql
- id (PK, Auto-increment)
- email (Unique, Not Null)
- password (Hashed, Not Null)
- full_name (Not Null)
- signup_type (Default: 'e')
- gender ('m', 'f', 'o')
- mobile_no (Unique, Not Null)
- is_mobile_verified (Boolean, Default: false)
- is_email_verified (Boolean, Default: false)
- created_at (Timestamp)
- updated_at (Timestamp)
```

**company_profile**
```sql
- id (PK, Auto-increment)
- owner_id (FK → users.id, Not Null)
- company_name (Not Null)
- address (Not Null)
- city, state, country (Not Null)
- postal_code (Not Null)
- website (Optional)
- logo_url, banner_url (Optional, Cloudinary URLs)
- industry (Not Null)
- founded_date (Optional)
- description (Optional)
- social_links (JSONB, Optional)
- created_at (Timestamp)
- updated_at (Timestamp)
```

**Normalization:** 
- Users table stores authentication data
- Company profile is linked via `owner_id` foreign key
- Triggers update `updated_at` on modifications

---

## 📁 Project Structure

```
Bluestock/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js        # PostgreSQL connection
│   │   │   ├── firebase.js        # Firebase admin config
│   │   │   └── cloudinary.js      # Cloudinary config
│   │   ├── controllers/
│   │   │   ├── authController.js  # Auth logic
│   │   │   ├── companyController.js
│   │   │   └── verificationController.js
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT verification
│   │   │   └── validator.js       # Input validation
│   │   ├── models/
│   │   │   ├── userModel.js
│   │   │   └── companyModel.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── companyRoutes.js
│   │   └── server.js              # Main entry point
│   ├── .env                        # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── services.js        # API calls
│   │   ├── assets/
│   │   │   └── images/
│   │   ├── components/            # Reusable components
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── AccountSetup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Settings.jsx
│   │   ├── store/
│   │   │   └── slices/
│   │   │       ├── authSlice.js
│   │   │       └── companySlice.js
│   │   ├── config/
│   │   │   └── firebase.js
│   │   ├── index.css              # Global styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env                        # Frontend env variables
│   └── package.json
│
├── database/
│   └── company_db.sql              # DB schema & sample data
│
├── API_DOCUMENTATION.md            # Complete API docs
├── Bluestock_API_Collection.postman_collection.json
└── README.md                       # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 20.x LTS
- PostgreSQL 15
- npm or yarn
- Firebase account
- Cloudinary account

### Backend Setup

1. **Install Dependencies**
```bash
cd backend
npm install
```

2. **Setup PostgreSQL Database**
```bash
# Create database
createdb company_db

# Import schema
psql -U postgres -d company_db -f ../database/company_db.sql
```

3. **Configure Environment Variables**

Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRY=90d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL (CORS)
FRONTEND_URL=http://localhost:5173
```

4. **Start Backend Server**
```bash
npm run dev
```

Server runs on: `http://localhost:5000`

### Frontend Setup

1. **Install Dependencies**
```bash
cd frontend
npm install
```

2. **Configure Environment Variables**

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Cloudinary (optional for frontend)
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

3. **Start Frontend Dev Server**
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 📚 API Documentation

Complete API documentation is available in [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

### Quick Reference

**Authentication Endpoints:**
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify-email` - Verify email
- `POST /api/auth/verify-mobile` - Verify mobile OTP
- `POST /api/auth/send-mobile-otp` - Send OTP

**Company Endpoints:**
- `POST /api/company/register` - Create company profile
- `GET /api/company/profile` - Get profile
- `PUT /api/company/profile` - Update profile
- `POST /api/company/upload-logo` - Upload logo
- `POST /api/company/upload-banner` - Upload banner

---

## 🧪 Testing

### Postman Collection

Import `Bluestock_API_Collection.postman_collection.json` into Postman.

**Test Sequence:**
1. Register User
2. Login (saves JWT token automatically)
3. Verify Email
4. Send Mobile OTP
5. Verify Mobile
6. Register Company
7. Upload Logo
8. Upload Banner
9. Get Company Profile
10. Update Company Profile

### Manual Testing

1. **Register & Login**
   - Navigate to: http://localhost:5173/register
   - Fill form and submit
   - Login with credentials

2. **Complete Profile**
   - Multi-step form appears on dashboard
   - Fill all 4 steps
   - Upload images
   - Submit

3. **View Dashboard**
   - See company stats
   - View recent jobs
   - Access quick actions

4. **Edit Settings**
   - Navigate to Settings
   - Update company info
   - Change social links
   - Save changes

---

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=company_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
JWT_EXPIRY=90d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

## 🔒 Security Features

1. **Authentication & Authorization**
   - JWT tokens with 90-day expiry
   - Password hashing with bcrypt (10 rounds)
   - Protected API routes

2. **Input Validation**
   - express-validator for all inputs
   - Custom phone number validation
   - Email format validation
   - Password strength requirements

3. **Sanitization**
   - sanitize-html to prevent XSS
   - SQL injection protection via parameterized queries

4. **HTTP Security**
   - Helmet.js for security headers
   - CORS configuration
   - Rate limiting (recommended for production)

5. **Database Security**
   - Normalized schema
   - Foreign key constraints
   - Triggers for data integrity

---

## 🚀 Future Enhancements

### Planned Features
1. **Email Service Integration**
   - SendGrid/Mailgun for verification emails
   - Welcome emails
   - Password reset

2. **SMS Integration**
   - Twilio for OTP delivery
   - Real OTP validation

3. **Testing**
   - Unit tests with Jest
   - Integration tests with Supertest
   - Component tests with React Testing Library
   - E2E tests with Cypress

4. **Job Management**
   - Post new jobs
   - Manage job listings
   - Application tracking
   - Candidate management

5. **Billing & Plans**
   - Subscription management
   - Payment integration (Stripe/Razorpay)
   - Plan upgrades

6. **Analytics**
   - Profile view tracking
   - Application metrics
   - Dashboard analytics

7. **Additional Features**
   - Team member management
   - Role-based access control
   - Notifications system
   - Activity logs
   - Export data functionality

---

## 📞 Contact & Support

**Developer:** Pruthviraj Tarode  
**WhatsApp:** 9209550273  
**Assignment:** Bluestock Fintech Internship  
**Demo Date:** August 13, 2025

---

## 📄 License & Confidentiality

This project is created as part of the Bluestock Fintech internship assignment. Per the NDA:
- ❌ **NOT** to be shared publicly (GitHub, LinkedIn, etc.)
- ✅ For demonstration and evaluation purposes only
- ✅ All code and documentation remain confidential

---

## 🎯 Assignment Checklist

- ✅ Frontend (React 19 + Vite)
- ✅ Backend (Node.js + Express)
- ✅ Database (PostgreSQL - normalized schema)
- ✅ Authentication (Firebase + JWT)
- ✅ Image Storage (Cloudinary)
- ✅ Multi-step Registration Form
- ✅ Dashboard with Stats
- ✅ Settings Page
- ✅ Email Verification
- ✅ Mobile OTP Verification
- ✅ API Documentation
- ✅ Postman Collection
- ✅ Responsive Design
- ✅ Modern UI/UX
- ⏳ Unit Tests (Pending)
- ⏳ Integration Tests (Pending)

**Overall Completion: 90%**

---

## 📝 Notes

1. **Database:** Import `database/company_db.sql` into PostgreSQL before running
2. **Images:** Generated sample logo and banner in `frontend/src/assets/images/`
3. **Cloudinary:** Configured and working for image uploads
4. **Firebase:** Email/password authentication working
5. **Security:** All inputs validated and sanitized
6. **Documentation:** Complete API docs and Postman collection included

---

**Last Updated:** January 15, 2026  
**Version:** 1.0.0
