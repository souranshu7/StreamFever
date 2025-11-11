import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { isAuthenticated } = useAuth();

  const subscriptionPlans = [
    {
      tier: 'basic',
      name: 'Basic',
      price: 99,
      features: ['HD Quality', 'Single Device', 'Basic Content'],
    },
    {
      tier: 'standard',
      name: 'Standard',
      price: 199,
      features: ['Full HD Quality', '2 Devices', 'Standard Content', 'Ad-Free'],
    },
    {
      tier: 'premium',
      name: 'Premium',
      price: 299,
      features: [
        '4K Quality',
        'Unlimited Devices',
        'All Content',
        'Ad-Free',
        'Early Access',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Unlimited Movies, TV Shows, and More
          </h1>
          <p className="text-xl mb-8">
            Watch anywhere. Cancel anytime.
          </p>
          {!isAuthenticated && (
            <Link
              to="/signup"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
            >
              Get Started
            </Link>
          )}
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Choose Your Plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.tier}
                className="bg-white rounded-lg shadow-lg p-8 transform hover:scale-105 transition-transform"
              >
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="text-4xl font-bold text-blue-600 mb-6">
                  ₹{plan.price}
                  <span className="text-lg text-gray-500">/month</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                {isAuthenticated ? (
                  <Link
                    to="/dashboard"
                    className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Subscribe Now
                  </Link>
                ) : (
                  <Link
                    to="/signup"
                    className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Get Started
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;

