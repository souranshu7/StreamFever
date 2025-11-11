import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  thumbnail: {
    type: String,
    required: true,
  },
  videoUrl: {
    type: String,
    required: true,
  },
  tierRequired: {
    type: String,
    enum: ['free', 'basic', 'standard', 'premium'],
    default: 'free',
  },
  genre: {
    type: String,
    default: 'general',
  },
}, {
  timestamps: true,
});

const Video = mongoose.model('Video', videoSchema);

export default Video;

