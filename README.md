# SmartBooking

## Overview

SmartBooking is a full-stack appointment booking system
that allows users to browse services, book appointments,
and manage their bookings.

The system provides an admin dashboard for managing
services, users, and appointments.

## Features

### User Features

- User registration and login
- Browse available services
- Book appointments
- View and cancel bookings
- Manage user profile

### Admin Features

- Admin dashboard
- Manage services (CRUD)
- Manage users
- Manage appointments
- Confirm or reject bookings

### Security

- JWT Authentication
- Password hashing with bcrypt
- Role-Based Access Control
- Protected Routes
- Booking conflict validation

## Technologies Used

### Frontend

- React.js
- JavaScript
- Material UI
- React Router
- Axios
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- REST APIs
- MVC Architecture

## Screenshots

### Landing Page
![Landing Page](screenshots/Landing.png)

### Login Page
![Login Page](screenshots/login.png)

### Register Page
![Register Page](screenshots/Register.png)

### User Home
![Home](screenshots/home.png)

### Services Page
![Services](screenshots/Services.png)

### My Bookings
![My Bookings](screenshots/MyBookings.png)

### User Profile
![Profile](screenshots/Profile.png)

### Admin Dashboard
![Admin Dashboard](screenshots/AdminDashboard.png)

### Manage Services
![Admin Services](screenshots/AdminServices.png)

### Manage Bookings
![Admin Bookings](screenshots/AdminBookings.png)

### Manage Users
![Admin Users](screenshots/AdminUsers.png)
## Installation

Clone the repository:

```bash
git clone https://github.com/eyas2003/SmartBooking.git
cd SmartBooking
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

## Author

Eyas Derar Hamed Dakhlallah

Computer Science - Jadara University

GitHub: https://github.com/eyas2003