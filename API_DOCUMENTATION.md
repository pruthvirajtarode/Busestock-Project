# Bluestock Company Registration Module - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. Register User
**Endpoint:** `POST /auth/register`

**Description:** Register a new company user with email and password

**Request Body:**
```json
{
  "email": "company@example.com",
  "password": "Password123!",
  "full_name": "John Doe",
  "gender": "m",
  "mobile_no": "+919876543210",
  "signup_type": "e"
}
```

**Validation Rules:**
- `email`: Valid email format
- `password`: Min 8 chars, must contain uppercase, lowercase, number, and special character
- `full_name`: 2-255 characters
- `gender`: 'm' (male), 'f' (female), or 'o' (other)
- `mobile_no`: Valid phone number with country code (e.g., +919876543210)
- `signup_type`: 'e' for email (default)

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "company@example.com",
      "full_name": "John Doe",
      "mobile_no": "+919876543210",
      "gender": "m",
      "is_email_verified": false,
      "is_mobile_verified": false
    }
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required"
    }
  ]
}
```

---

### 2. Login User
**Endpoint:** `POST /auth/login`

**Description:** Login with email and password, returns JWT token

**Request Body:**
```json
{
  "email": "company@example.com",
  "password": "Password123!"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "company@example.com",
      "full_name": "John Doe",
      "mobile_no": "+919876543210",
      "is_email_verified": false,
      "is_mobile_verified": false
    }
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Verify Email
**Endpoint:** `GET /auth/verify-email?token=<email>`

**Description:** Verify user's email address

**Query Parameters:**
- `token`: User's email (in production, use secure token)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Email verified successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "User not found"
}
```

---

### 4. Send Mobile OTP
**Endpoint:** `POST /auth/send-mobile-otp`

**Description:** Send OTP to user's mobile number for verification

**Request Body:**
```json
{
  "mobile_no": "+919876543210"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "data": {
    "otp": "123456"
  }
}
```

**Note:** In production, OTP should NOT be sent in response. This is for demo purposes only.

---

### 5. Verify Mobile OTP
**Endpoint:** `POST /auth/verify-mobile`

**Description:** Verify mobile number with OTP

**Request Body:**
```json
{
  "mobile_no": "+919876543210",
  "otp": "123456"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Mobile number verified successfully",
  "data": {
    "user": {
      "id": 1,
      "email": "company@example.com",
      "mobile_no": "+919876543210",
      "is_mobile_verified": true
    }
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Invalid OTP format"
}
```

---

### 6. Resend Email Verification
**Endpoint:** `POST /auth/resend-email-verification`

**Description:** Resend email verification link

**Request Body:**
```json
{
  "email": "company@example.com"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Verification email sent successfully"
}
```

---

### 7. Get Current User
**Endpoint:** `GET /auth/me`

**Description:** Get currently authenticated user details

**Headers Required:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": 1,
      "email": "company@example.com",
      "full_name": "John Doe",
      "mobile_no": "+919876543210",
      "gender": "m",
      "is_email_verified": true,
      "is_mobile_verified": true,
      "created_at": "2025-01-15T06:30:00.000Z"
    }
  }
}
```

---

## Company Profile Endpoints

### 8. Register Company Profile
**Endpoint:** `POST /company/register`

**Description:** Create company profile after user registration

**Headers Required:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "company_name": "TechVentures Solutions",
  "address": "Tech Park Building, 4th Floor, Sector 21",
  "city": "Pune",
  "state": "Maharashtra",
  "country": "India",
  "postal_code": "411001",
  "website": "https://www.techventures-solutions.com",
  "logo_url": "",
  "banner_url": "",
  "industry": "Finance",
  "founded_date": "2020-01-15",
  "description": "Leading fintech company...",
  "social_links": {
    "linkedin": "https://linkedin.com/company/techventures",
    "facebook": "https://facebook.com/techventures",
    "twitter": "https://twitter.com/techventures",
    "instagram": "https://instagram.com/techventures",
    "youtube": "https://youtube.com/@techventures"
  }
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Company profile created successfully",
  "data": {
    "company": {
      "id": 1,
      "owner_id": 1,
      "company_name": "TechVentures Solutions",
      "address": "Tech Park Building, 4th Floor, Sector 21",
      "city": "Pune",
      "state": "Maharashtra",
      "country": "India",
      "postal_code": "411001",
      "website": "https://www.techventures-solutions.com",
      "industry": "Finance",
      "created_at": "2025-01-15T06:30:00.000Z"
    }
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "Company profile already exists. Use update endpoint instead."
}
```

---

### 9. Get Company Profile
**Endpoint:** `GET /company/profile`

**Description:** Fetch company profile for authenticated user

**Headers Required:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "company": {
      "id": 1,
      "owner_id": 1,
      "company_name": "TechVentures Solutions",
      "address": "Tech Park Building, 4th Floor, Sector 21",
      "city": "Pune",
      "state": "Maharashtra",
      "country": "India",
      "postal_code": "411001",
      "website": "https://www.techventures-solutions.com",
      "logo_url": "https://res.cloudinary.com/...",
      "banner_url": "https://res.cloudinary.com/...",
      "industry": "Finance",
      "founded_date": "2020-01-15",
      "description": "Leading fintech company...",
      "social_links": {
        "linkedin": "https://linkedin.com/company/techventures",
        "facebook": "https://facebook.com/techventures",
        "twitter": "https://twitter.com/techventures"
      },
      "created_at": "2025-01-15T06:30:00.000Z",
      "updated_at": "2025-01-15T06:30:00.000Z"
    }
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Company profile not found"
}
```

---

### 10. Update Company Profile
**Endpoint:** `PUT /company/profile`

**Description:** Update company profile details

**Headers Required:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "company_name": "Updated Company Name",
  "description": "Updated description...",
  "website": "https://www.updated-company.com",
  "social_links": {
    "linkedin": "https://linkedin.com/company/updated",
    "twitter": "https://twitter.com/updated"
  }
}
```

**Note:** Only fields that need to be updated should be sent.

**Success Response (200):**
```json
{
  "success": true,
  "message": "Company profile updated successfully",
  "data": {
    "company": {
      "id": 1,
      "company_name": "Updated Company Name",
      "description": "Updated description...",
      "updated_at": "2025-01-15T07:00:00.000Z"
    }
  }
}
```

---

### 11. Upload Company Logo
**Endpoint:** `POST /company/upload-logo`

**Description:** Upload company logo to Cloudinary

**Headers Required:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `logo`: Image file (jpg, jpeg, png, webp)

**Validation:**
- Max file size: 5MB
- Allowed formats: jpg, jpeg, png, webp

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logo uploaded successfully",
  "data": {
    "logo_url": "https://res.cloudinary.com/drjplmwy/image/upload/v1234567890/company_logos/abc123.jpg",
    "public_id": "company_logos/abc123"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "No file uploaded"
}
```

---

### 12. Upload Company Banner
**Endpoint:** `POST /company/upload-banner`

**Description:** Upload company banner to Cloudinary

**Headers Required:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Form Data:**
- `banner`: Image file (jpg, jpeg, png, webp)

**Validation:**
- Max file size: 5MB
- Allowed formats: jpg, jpeg, png, webp

**Success Response (200):**
```json
{
  "success": true,
  "message": "Banner uploaded successfully",
  "data": {
    "banner_url": "https://res.cloudinary.com/drjplmwy/image/upload/v1234567890/company_banners/xyz789.jpg",
    "public_id": "company_banners/xyz789"
  }
}
```

---

## Common Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Resource created successfully |
| 400 | Bad request - validation errors |
| 401 | Unauthorized - invalid/missing token |
| 404 | Resource not found |
| 409 | Conflict - resource already exists |
| 500 | Internal server error |

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message description",
  "errors": [
    {
      "field": "field_name",
      "message": "Specific error message"
    }
  ]
}
```

---

## JWT Token Details

- **Algorithm:** HS256
- **Expiry:** 90 days
- **Payload:**
  ```json
  {
    "userId": 1,
    "email": "company@example.com",
    "iat": 1234567890,
    "exp": 1242343890
  }
  ```

---

## Testing with Postman/Thunder Client

### Setup Environment Variables
```
BASE_URL=http://localhost:5000/api
JWT_TOKEN=<your_token_here>
```

### Test Sequence:
1. Register user → Save user ID
2. Login → Save JWT token
3. Verify email (optional)
4. Send Mobile OTP → Save OTP
5. Verify Mobile with OTP
6. Register company profile (with token)
7. Get company profile
8. Upload logo
9. Upload banner
10. Update company profile

---

## Notes

1. **Firebase Integration:** Email/password authentication is handled by Firebase on the client side.
2. **Cloudinary:** Images are stored in Cloudinary with transformation (logo: 400x400, banner: 1200x400).
3. **Security:** All passwords are hashed with bcrypt. Inputs are sanitized with sanitize-html.
4. **Database:** PostgreSQL with normalized schema (users and company_profile tables).
5. **Production Considerations:**
   - Use secure token generation for email verification (not plain email)
   - Implement rate limiting for OTP sending
   - Add reCAPTCHA for registration
   - Implement proper OTP validation (not demo mode)
   - Add request logging
   - Implement proper error monitoring

---

## Contact

For API support or questions:
- **WhatsApp:** 9209550273
- **Project:** Bluestock Fintech - Company Registration Module

---

**Document Version:** 1.0  
**Last Updated:** January 15, 2026  
**Author:** Pruthviraj Tarode
