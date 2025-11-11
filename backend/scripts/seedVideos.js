import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Video from '../models/Video.js';

dotenv.config();

const sampleVideos = [
  {
    title: 'Introduction to Web Development',
    description: 'Learn the basics of web development with HTML, CSS, and JavaScript.',
    thumbnail: 'https://via.placeholder.com/300x200?text=Web+Development',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    tierRequired: 'free',
    genre: 'education',
  },
  {
    title: 'Advanced React Patterns',
    description: 'Master advanced React patterns and best practices for building scalable applications.',
    thumbnail: 'https://via.placeholder.com/300x200?text=React+Advanced',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    tierRequired: 'basic',
    genre: 'education',
  },
  {
    title: 'Node.js Backend Development',
    description: 'Build robust backend applications with Node.js and Express.',
    thumbnail: 'https://via.placeholder.com/300x200?text=Node.js',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    tierRequired: 'standard',
    genre: 'education',
  },
  {
    title: 'MongoDB Database Design',
    description: 'Learn how to design and optimize MongoDB databases for your applications.',
    thumbnail: 'https://via.placeholder.com/300x200?text=MongoDB',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    tierRequired: 'standard',
    genre: 'education',
  },
  {
    title: 'Full-Stack MERN Development',
    description: 'Complete guide to building full-stack applications with the MERN stack.',
    thumbnail: 'https://via.placeholder.com/300x200?text=MERN+Stack',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    tierRequired: 'premium',
    genre: 'education',
  },
  {
    title: 'Microservices Architecture',
    description: 'Learn how to build scalable microservices architectures.',
    thumbnail: 'https://via.placeholder.com/300x200?text=Microservices',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    tierRequired: 'premium',
    genre: 'education',
  },
  {
    title: 'AWS Cloud Services',
    description: 'Master AWS cloud services for deploying and scaling applications.',
    thumbnail: 'https://via.placeholder.com/300x200?text=AWS',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    tierRequired: 'premium',
    genre: 'education',
  },
  {
    title: 'Docker and Kubernetes',
    description: 'Containerization and orchestration with Docker and Kubernetes.',
    thumbnail: 'https://via.placeholder.com/300x200?text=Docker',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    tierRequired: 'premium',
    genre: 'education',
  },
];

const seedVideos = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/video_streaming', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');

    // Clear existing videos
    await Video.deleteMany({});
    console.log('Cleared existing videos');

    // Insert sample videos
    const videos = await Video.insertMany(sampleVideos);
    console.log(`Inserted ${videos.length} videos`);

    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding videos:', error);
    process.exit(1);
  }
};

seedVideos();

