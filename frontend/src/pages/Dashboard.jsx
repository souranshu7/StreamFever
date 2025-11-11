import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import PaymentModal from '../components/PaymentModal';

const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedTier, setSelectedTier] = useState(null);

  useEffect(() => {
    fetchVideos();
  }, [user]);

  const fetchVideos = async () => {
    try {
      const response = await axios.get('/api/videos/all');
      setVideos(response.data.videos);
      setError('');
    } catch (error) {
      console.error('Error fetching videos:', error);
      setError('Failed to load videos');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = (tier) => {
    setSelectedTier(tier);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (updatedUser) => {
    updateUser(updatedUser);
    setShowPaymentModal(false);
    fetchVideos(); // Refresh videos to show newly accessible content
  };

  const subscriptionPlans = [
    { tier: 'basic', name: 'Basic', price: 99 },
    { tier: 'standard', name: 'Standard', price: 199 },
    { tier: 'premium', name: 'Premium', price: 299 },
  ];

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Welcome, {user?.name}!</h1>
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">Your Subscription</h2>
          <p className="text-gray-600">
            Current Tier: <span className="font-bold">{user?.subscriptionTier || 'free'}</span>
          </p>
          <p className="text-gray-600">
            Payment Status: <span className="font-bold">{user?.paymentStatus || 'pending'}</span>
          </p>
          {(!user?.paymentStatus || user.paymentStatus === 'pending') && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Upgrade your subscription:</p>
              <div className="flex space-x-2">
                {subscriptionPlans.map((plan) => (
                  <button
                    key={plan.tier}
                    onClick={() => handleSubscribe(plan.tier)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                  >
                    {plan.name} - ₹{plan.price}/month
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4">Available Videos</h2>
        {videos.length === 0 ? (
          <p className="text-gray-600">No videos available. Please subscribe to access content.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {videos.map((video) => (
              <Link
                key={video._id}
                to={`/video/${video._id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={video.thumbnail || 'https://via.placeholder.com/300x200'}
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{video.title}</h3>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {video.description}
                  </p>
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {video.tierRequired}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {showPaymentModal && selectedTier && (
        <PaymentModal
          tier={selectedTier}
          onClose={() => {
            setShowPaymentModal(false);
            setSelectedTier(null);
          }}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

export default Dashboard;

