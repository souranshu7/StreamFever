// Subscription tier hierarchy
const tierHierarchy = {
  free: 0,
  basic: 1,
  standard: 2,
  premium: 3,
};

export const subscriptionMiddleware = (requiredTier) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const userTier = req.user.subscriptionTier || 'free';
    const userTierLevel = tierHierarchy[userTier] || 0;
    const requiredTierLevel = tierHierarchy[requiredTier] || 0;

    if (userTierLevel >= requiredTierLevel && req.user.paymentStatus === 'completed') {
      next();
    } else {
      return res.status(403).json({
        message: `This content requires a ${requiredTier} subscription. Your current tier is ${userTier}.`,
      });
    }
  };
};

