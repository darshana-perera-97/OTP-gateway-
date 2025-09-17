# OTP Gateway - Login & Create Account System

A full-stack authentication system built with React, Node.js, Express, and MongoDB, featuring Bootstrap styling for a modern UI.

## Features

- **User Registration**: Create new accounts with email validation
- **User Login**: Secure authentication with JWT tokens
- **Password Security**: Bcrypt hashing for password protection
- **Responsive Design**: Bootstrap-powered UI that works on all devices
- **Protected Routes**: Dashboard accessible only after login
- **Form Validation**: Client-side and server-side validation

## Tech Stack

### Frontend
- React 19.1.1
- React Router DOM
- Bootstrap 5
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcryptjs for password hashing
- CORS for cross-origin requests

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd OTP-gateway-
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/otp-gateway
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Start MongoDB
Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in your `.env` file.

### 5. Run the Application

#### Start Backend Server
```bash
cd backend
npm start
# or for development with auto-restart
npm run dev
```

#### Start Frontend Development Server
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - User login
- `GET /api/user/profile` - Get user profile (protected)

### Health Check
- `GET /api/health` - Server health status

## Usage

1. **Create Account**: Navigate to `/create-account` to register a new user
2. **Login**: Use `/login` to sign in with existing credentials
3. **Dashboard**: After successful login, you'll be redirected to `/dashboard`

## Project Structure

```
OTP-gateway-/
├── backend/
│   ├── server.js          # Express server with API routes
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js           # Login component
│   │   │   ├── CreateAccount.js   # Registration component
│   │   │   └── Dashboard.js       # Protected dashboard
│   │   ├── App.js         # Main app with routing
│   │   └── index.js       # React entry point
│   └── package.json       # Frontend dependencies
└── README.md
```

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- CORS protection
- Input validation and sanitization
- Protected routes

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start    # Hot reload enabled
```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/otp-gateway
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
