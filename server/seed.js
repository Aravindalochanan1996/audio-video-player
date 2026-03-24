const mongoose = require('mongoose');
const Video = require('./models/Video');

const seedVideos = [
  {
    title: 'Angular Tutorial for Beginners - 1 - Introduction',
    url: 'https://www.youtube.com/watch?v=k5E2AVpwsko',
    type: 'youtube',
    thumbnail: 'https://img.youtube.com/vi/k5E2AVpwsko/0.jpg'
  },
  {
    title: 'Angular Tutorial for Beginners - 2 - Getting Started',
    url: 'https://www.youtube.com/watch?v=0eWrpsCLMJQ',
    type: 'youtube',
    thumbnail: 'https://img.youtube.com/vi/0eWrpsCLMJQ/0.jpg'
  },
  {
    title: 'Angular Tutorial for Beginners - 3 - Project Structure',
    url: 'https://www.youtube.com/watch?v=mZ7pT9T_87s',
    type: 'youtube',
    thumbnail: 'https://img.youtube.com/vi/mZ7pT9T_87s/0.jpg'
  },
  {
    title: 'Local Stream Video Test',
    url: 'sample.mp4',
    type: 'local',
    thumbnail: 'https://via.placeholder.com/150?text=Local+Video'
  }
];

const seedDB = async () => {
  try {
    await Video.deleteMany({});
    await Video.insertMany(seedVideos);
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = seedDB;
