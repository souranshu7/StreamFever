# MERN Video Streaming Platform

A full-stack video streaming platform built with MongoDB, Express.js, React, and Node.js, featuring user authentication, subscription management, and tier-based video access.

## Features

- ✅ User Authentication (Signup, Login, Logout) with JWT
- ✅ Subscription System with three tiers (Basic ₹99, Standard ₹199, Premium ₹299)
- ✅ Razorpay Payment Integration
- ✅ Tier-based Video Access Control
- ✅ Video Streaming Functionality
- ✅ Modern React Frontend with TailwindCSS
- ✅ RESTful API Backend

## Tech Stack

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- TailwindCSS
- Razorpay SDK

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- Razorpay SDK

## Project Structure

```
MERN_Video_Streaming_Platform/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Video.js
│   │   └── Payment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── videoRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── subscriptionMiddleware.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Razorpay Account (for payment integration)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/video_streaming
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

4. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Razorpay Setup

1. Create a Razorpay account at https://razorpay.com
2. Get your Test API keys from the Razorpay Dashboard
3. Add the keys to your backend `.env` file:
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
4. Add the key ID to your frontend `.env` file (optional)

## MongoDB Setup

### Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service
3. Update `MONGODB_URI` in backend `.env` file

### MongoDB Atlas
1. Create an account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get your connection string
3. Update `MONGODB_URI` in backend `.env` file

## Seeding Sample Data

To add sample videos to the database, you can use the following script:

```bash
cd backend
node scripts/seedVideos.js
```

Or manually add videos through MongoDB or create an admin panel.

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

### Payments
- `POST /api/payment/create-order` - Create Razorpay order (protected)
- `POST /api/payment/verify` - Verify payment (protected)

### Videos
- `GET /api/videos/all` - Get all accessible videos (protected)
- `GET /api/videos/:id` - Get video by ID (protected)
- `GET /api/videos/premium` - Get premium videos (protected, premium tier required)

## Subscription Tiers

- **Free**: Access to free content only
- **Basic** (₹99/month): HD Quality, Single Device, Basic Content
- **Standard** (₹199/month): Full HD Quality, 2 Devices, Standard Content, Ad-Free
- **Premium** (₹299/month): 4K Quality, Unlimited Devices, All Content, Ad-Free, Early Access

## Usage

1. Start MongoDB (if using local)
2. Start the backend server
3. Start the frontend server
4. Open `http://localhost:3000` in your browser
5. Sign up for an account
6. Browse available videos (free tier)
7. Subscribe to a plan to access premium content
8. Watch videos based on your subscription tier

## Environment Variables

### Backend
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `RAZORPAY_KEY_ID` - Razorpay API key ID
- `RAZORPAY_KEY_SECRET` - Razorpay API key secret

### Frontend (Optional)
- `VITE_API_URL` - Backend API URL
- `VITE_RAZORPAY_KEY_ID` - Razorpay key ID

## Notes

- This is a test application. Use Razorpay test keys for development.
- Videos should be stored in a cloud storage service (AWS S3) or local storage for production.
- Update JWT_SECRET with a strong random string in production.
- Implement proper error handling and validation for production use.

## License

ISC

