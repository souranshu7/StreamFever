import express from 'express';
import Video from '../models/Video.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { subscriptionMiddleware } from '../middleware/subscriptionMiddleware.js';

const router = express.Router();

// Get all videos (with tier filtering for authenticated users)
router.get('/all', authMiddleware, async (req, res) => {
  try {
    const userTier = req.user.subscriptionTier || 'free';
    const userPaymentStatus = req.user.paymentStatus || 'pending';

    // Tier hierarchy
    const tierLevels = {
      free: 0,
      basic: 1,
      standard: 2,
      premium: 3,
    };

    const userTierLevel = tierLevels[userTier] || 0;

    // Get all videos
    const allVideos = await Video.find().sort({ createdAt: -1 });

    // Filter videos based on user's subscription tier
    const accessibleVideos = allVideos.filter((video) => {
      const videoTierLevel = tierLevels[video.tierRequired] || 0;
      // If payment is completed, check tier access
      // If payment is pending, only show free content
      if (userPaymentStatus === 'completed') {
        return userTierLevel >= videoTierLevel;
      } else {
        return video.tierRequired === 'free';
      }
    });

    res.json({
      videos: accessibleVideos,
      userTier: userTier,
      paymentStatus: userPaymentStatus,
    });
  } catch (error) {
    console.error('Get videos error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get videos for a specific tier (protected route)
router.get('/premium', authMiddleware, subscriptionMiddleware('premium'), async (req, res) => {
  try {
    const videos = await Video.find({ tierRequired: 'premium' }).sort({ createdAt: -1 });
    res.json({ videos });
  } catch (error) {
    console.error('Get premium videos error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get a single video by ID (with access check)
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    const userTier = req.user.subscriptionTier || 'free';
    const userPaymentStatus = req.user.paymentStatus || 'pending';

    const tierLevels = {
      free: 0,
      basic: 1,
      standard: 2,
      premium: 3,
    };

    const userTierLevel = tierLevels[userTier] || 0;
    const videoTierLevel = tierLevels[video.tierRequired] || 0;

    // Check if user has access
    if (userPaymentStatus === 'completed' && userTierLevel >= videoTierLevel) {
      res.json({ video });
    } else if (video.tierRequired === 'free') {
      res.json({ video });
    } else {
      return res.status(403).json({
        message: `This video requires a ${video.tierRequired} subscription`,
      });
    }
  } catch (error) {
    console.error('Get video error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

