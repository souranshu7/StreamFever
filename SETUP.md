# Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

Or use the root script:
```bash
npm run install:all
```

### 2. Configure Environment Variables

#### Backend (.env)
Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/video_streaming
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

#### Frontend (.env) - Optional
Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### 3. Set Up MongoDB

#### Option A: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas
1. Create an account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in backend `.env` file

### 4. Set Up Razorpay

1. Create a Razorpay account at https://razorpay.com
2. Go to Dashboard > Settings > API Keys
3. Generate Test API Keys
4. Add the keys to your backend `.env` file:
   - `RAZORPAY_KEY_ID` (starts with `rzp_test_`)
   - `RAZORPAY_KEY_SECRET`

### 5. Seed Sample Videos

```bash
cd backend
node scripts/seedVideos.js
```

This will add sample videos to your database with different subscription tiers.

### 6. Start the Application

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

### 7. Access the Application

Open your browser and go to `http://localhost:3000`

## Testing the Application

### 1. Create an Account
- Click "Sign Up" on the landing page
- Fill in your name, email, and password
- You'll be automatically logged in

### 2. Browse Videos
- After login, you'll see the dashboard
- Free tier users can only see free content
- Subscribe to a plan to access more content

### 3. Test Payment (Razorpay Test Mode)
- Click on a subscription plan
- Use Razorpay test card details:
  - Card Number: `4111 1111 1111 1111`
  - CVV: Any 3 digits (e.g., `123`)
  - Expiry: Any future date (e.g., `12/25`)
  - Name: Any name

### 4. Watch Videos
- After successful payment, you'll have access to videos based on your subscription tier
- Click on any video to watch it

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your `MONGODB_URI` in the `.env` file
- For Atlas, make sure your IP is whitelisted

### Razorpay Payment Error
- Verify your Razorpay keys are correct
- Make sure you're using test keys (starts with `rzp_test_`)
- Check that the keys are added to the backend `.env` file

### CORS Error
- Make sure the backend is running on port 5000
- Check that the frontend proxy is configured correctly in `vite.config.js`

### Video Not Loading
- Check that videos are seeded in the database
- Verify video URLs are accessible
- For production, upload videos to AWS S3 or similar service

## Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Use production Razorpay keys
4. Set up MongoDB Atlas or a production MongoDB instance
5. Configure CORS for your domain
6. Use environment variables for all sensitive data

### Frontend
1. Build the frontend: `npm run build`
2. Serve the `dist` folder using a web server (nginx, Apache, etc.)
3. Configure API URL for production
4. Set up HTTPS

### Video Storage
- Upload videos to AWS S3 or similar cloud storage
- Update video URLs in the database
- Configure CDN for better streaming performance

## Additional Notes

- This is a test application. Use test credentials for development.
- For production, implement proper error handling and validation.
- Add rate limiting and security measures.
- Implement video transcoding for different qualities.
- Add user analytics and monitoring.

