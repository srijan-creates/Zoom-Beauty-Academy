# 🎓 Zoom Beauty Academy

A comprehensive full-stack web application for managing beauty academy operations, including course enrollments, bookings, blog management, and administrative functionalities.


## 🌐 Live Demo

Visit the live application: **[https://zoom-beauty-academy.netlify.app/](https://zoom-beauty-academy.netlify.app/)**

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎯 User Features
- **Course Management**: Browse and explore various beauty courses
- **Course Enrollment**: Enroll in courses with detailed information
- **Service Booking**: Book beauty services with an intuitive booking form
- **Blog Section**: Read beauty tips, tutorials, and industry insights
- **Gallery**: View portfolio and work samples
- **Success Stories**: Explore testimonials and student achievements
- **User Authentication**: Secure registration, login, and email verification
- **My Enrollments**: Track personal course enrollments

### 🛡️ Admin Features
- **Dashboard**: Comprehensive analytics and overview
- **Course Management**: Create, update, and delete courses
- **Service Management**: Manage beauty services offered
- **Blog Management**: Create and manage blog posts
- **Gallery Management**: Upload and organize gallery images
- **Booking Management**: View and manage service bookings
- **User Management**: Manage user accounts and permissions
- **Enrollment Management**: Track and manage student enrollments

### 🔐 Security Features
- JWT-based authentication
- Email verification system
- Password encryption with bcrypt
- Rate limiting for API protection
- Input validation and sanitization
- Helmet.js for security headers
- CORS configuration

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19.1.0 with TypeScript
- **Build Tool**: Vite 7.0.4
- **Routing**: React Router DOM 7.7.1
- **State Management**: Redux Toolkit 2.11.1
- **UI Framework**: Material-UI (MUI) 7.3.6
- **Styling**: Tailwind CSS 4.1.11
- **HTTP Client**: Axios 1.13.2
- **Charts**: Chart.js 4.5.1, Recharts 3.5.1
- **Notifications**: React Hot Toast, React Toastify
- **Animations**: React CountUp, React Intersection Observer
- **Carousel**: React Slick
- **Icons**: React Icons

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js 5.2.1
- **Database**: MongoDB with Mongoose 9.0.1
- **Authentication**: JWT (jsonwebtoken 9.0.3)
- **Password Hashing**: bcrypt 6.0.0
- **File Upload**: Multer 2.0.2
- **Cloud Storage**: Cloudinary 2.8.0
- **Email**: Nodemailer 7.0.11
- **Security**: Helmet 8.1.0, CORS 2.8.5
- **Validation**: Express Validator 7.3.1
- **Rate Limiting**: Express Rate Limit 8.2.1

---

## 📁 Project Structure

```
zoom-v2/
├── frontend/                 # React + TypeScript frontend
│   ├── src/
│   │   ├── assets/          # Static assets (images, fonts, etc.)
│   │   ├── components/      # Reusable React components
│   │   ├── constants/       # Constants and configuration
│   │   ├── Layouts/         # Layout components (Public, Admin)
│   │   ├── Pages/           # Page components
│   │   │   ├── Admin/       # Admin dashboard pages
│   │   │   ├── AboutPage/
│   │   │   ├── Blog/
│   │   │   ├── BookingForm/
│   │   │   ├── Courses/
│   │   │   ├── Gallery/
│   │   │   ├── HomePage/
│   │   │   └── ...
│   │   ├── redux/           # Redux store and slices
│   │   ├── utils/           # Utility functions
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                  # Node.js + Express backend
│   ├── src/
│   │   ├── config/          # Database and configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Custom middleware (auth, etc.)
│   │   ├── models/          # Mongoose schemas
│   │   │   ├── authSchema.js
│   │   │   ├── blogSchema.js
│   │   │   ├── bookingSchema.js
│   │   │   ├── courseSchema.js
│   │   │   ├── enrollmentSchema.js
│   │   │   ├── gallerySchema.js
│   │   │   └── servicesSchema.js
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Utility functions
│   │   ├── uploads/         # File upload directory
│   │   ├── index.js         # Server entry point
│   │   └── seed.js          # Database seeding
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd zoom-v2
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up Environment Variables**
   
   Create a `.env` file in the `backend` directory (see [Environment Variables](#-environment-variables))

5. **Seed the Database (Optional)**
   ```bash
   cd backend
   node src/seed.js
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000` (or your configured PORT)

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Build for Production**
   
   Frontend:
   ```bash
   cd frontend
   npm run build
   ```
   
   Backend:
   ```bash
   cd backend
   npm start
   ```

---

## 🔐 Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=your_mongodb_connection_string

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Email Configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_app_password
EMAIL_FROM=noreply@zoombeautyacademy.com

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL (for CORS and email links)
FRONTEND_URL=http://localhost:5173
```

---

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - User login
- `GET /verify/:token` - Verify email
- `POST /resend-verification` - Resend verification email

### Courses (`/api/course`)
- `GET /` - Get all courses
- `GET /:id` - Get course by ID
- `POST /` - Create course (Admin)
- `PUT /:id` - Update course (Admin)
- `DELETE /:id` - Delete course (Admin)

### Services (`/api/services`)
- `GET /` - Get all services
- `GET /:id` - Get service by ID
- `POST /` - Create service (Admin)
- `PUT /:id` - Update service (Admin)
- `DELETE /:id` - Delete service (Admin)

### Blog (`/api/blog`)
- `GET /` - Get all blog posts
- `GET /:id` - Get blog post by ID
- `POST /` - Create blog post (Admin)
- `PUT /:id` - Update blog post (Admin)
- `DELETE /:id` - Delete blog post (Admin)

### Gallery (`/api/gallery`)
- `GET /` - Get all gallery images
- `POST /` - Upload image (Admin)
- `DELETE /:id` - Delete image (Admin)

### Bookings (`/api/booking`)
- `GET /` - Get all bookings (Admin)
- `POST /` - Create booking
- `PUT /:id` - Update booking status (Admin)
- `DELETE /:id` - Delete booking (Admin)

### Enrollments (`/api/enrollment`)
- `GET /` - Get all enrollments (Admin)
- `GET /my-enrollments` - Get user's enrollments (Authenticated)
- `POST /` - Create enrollment (Authenticated)
- `PUT /:id` - Update enrollment (Admin)
- `DELETE /:id` - Delete enrollment (Admin)

---


