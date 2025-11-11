import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { authMiddleware } from '../middleware/authMiddleware.js';
import User from '../models/User.js';
import Payment from '../models/Payment.js';

const router = express.Router();

// Hardcoded Razorpay test credentials (for development/testing only)
const RAZORPAY_KEY_ID = 'rzp_test_Rdv2bcoOuvyNkU';
const RAZORPAY_KEY_SECRET = 'eGrRK7G2Xz1mQ6wDQkHJs10h';

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: RAZORPAY_KEY_ID,
  key_secret: RAZORPAY_KEY_SECRET,
});

// Subscription tier prices
const subscriptionPrices = {
  basic: 99,
  standard: 199,
  premium: 299,
};

// Create order
router.post('/create-order', authMiddleware, async (req, res) => {
  try {
    const { subscriptionTier } = req.body;

    if (!subscriptionTier || !['basic', 'standard', 'premium'].includes(subscriptionTier)) {
      return res.status(400).json({ message: 'Invalid subscription tier' });
    }

    const amount = subscriptionPrices[subscriptionTier] * 100; // Convert to paise

    const options = {
      amount: amount,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
      notes: {
        userId: req.user._id.toString(),
        subscriptionTier: subscriptionTier,
      },
    };

    const order = await razorpay.orders.create(options);

    // Save payment record
    const payment = new Payment({
      userId: req.user._id,
      orderId: order.id,
      amount: amount / 100,
      subscriptionTier: subscriptionTier,
      status: 'pending',
    });

    await payment.save();

    res.json({
      orderId: order.id,
      amount: amount,
      currency: order.currency,
      key: RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error('Create order error:', error);
    
    // Handle Razorpay authentication errors specifically
    if (error.statusCode === 401 || error.error?.code === 'BAD_REQUEST_ERROR') {
      return res.status(500).json({ 
        message: 'Payment gateway authentication failed.',
        error: error.error?.description || 'Invalid Razorpay API credentials'
      });
    }
    
    res.status(500).json({ 
      message: 'Failed to create payment order', 
      error: error.message || 'Unknown error occurred'
    });
  }
});

// Verify payment
router.post('/verify', authMiddleware, async (req, res) => {
  try {
    const { orderId, paymentId, signature, subscriptionTier } = req.body;

    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({ message: 'Missing payment details' });
    }

    // Verify signature
    const text = orderId + '|' + paymentId;
    const generatedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(text)
      .digest('hex');

    if (generatedSignature !== signature) {
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    // Update payment record
    const payment = await Payment.findOne({ orderId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    payment.paymentId = paymentId;
    payment.signature = signature;
    payment.status = 'completed';
    await payment.save();

    // Update user subscription
    const user = await User.findById(req.user._id);
    if (user) {
      user.subscriptionTier = subscriptionTier;
      user.paymentStatus = 'completed';
      await user.save();
    }

    res.json({
      message: 'Payment verified successfully',
      payment: {
        orderId: payment.orderId,
        paymentId: payment.paymentId,
        amount: payment.amount,
        subscriptionTier: payment.subscriptionTier,
        status: payment.status,
      },
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        subscriptionTier: user.subscriptionTier,
        paymentStatus: user.paymentStatus,
      },
    });
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

