import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const VideoPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchVideo();
  }, [id]);

  const fetchVideo = async () => {
    try {
      const response = await axios.get(`/api/videos/${id}`);
      setVideo(response.data.video);
      setError('');
    } catch (error) {
      console.error('Error fetching video:', error);
      if (error.response?.status === 403) {
        setError(error.response.data.message);
      } else {
        setError('Failed to load video');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading video...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Go Back to Dashboard
        </button>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Video not found</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/dashboard')}
        className="mb-4 text-blue-600 hover:text-blue-800"
      >
        ← Back to Dashboard
      </button>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="aspect-video bg-black">
          <video
            src={video.videoUrl}
            controls
            className="w-full h-full"
            controlsList="nodownload"
          >
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{video.title}</h1>
          <p className="text-gray-600 mb-4">{video.description}</p>
          <div className="flex items-center space-x-4">
            <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded">
              {video.tierRequired} tier
            </span>
            {video.genre && (
              <span className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded">
                {video.genre}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;

