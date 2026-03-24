import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VideoList from './components/VideoList';
import VideoPlayer from './components/VideoPlayer';

function App() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const apiBase = import.meta.env.VITE_API_BASE_URL || '/api';
        const response = await axios.get(`${apiBase}/videos`);
        setVideos(response.data);
      } catch (error) {
        console.error('Error fetching videos:', error);
      }
    };

    fetchVideos();
  }, []);

  const handleSelectVideo = (video) => {
    setSelectedVideo(video);
  };

  return (
    <div className="App" style={{ maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ padding: '20px', borderBottom: '1px solid #eee', marginBottom: '20px' }}>
        <h1 style={{ margin: '0', color: '#333' }}>Angular Tutorial Videos</h1>
      </header>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
        <VideoPlayer video={selectedVideo} />
        <VideoList videos={videos} onSelectVideo={handleSelectVideo} />
      </div>
    </div>
  );
}

export default App;
