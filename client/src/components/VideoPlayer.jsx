import React from 'react';

const VideoPlayer = ({ video }) => {
  if (!video) return <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f9f9f9', margin: '20px', borderRadius: '8px' }}>Select a video to play</div>;

  const getYoutubeEmbedUrl = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    const videoId = (match && match[2].length === 11) ? match[2] : null;
    return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
  };

  const getStreamUrl = (filename) => {
    const apiBase = import.meta.env.VITE_API_BASE_URL || '/api';
    return `${apiBase}/stream/${filename}`;
  };

  return (
    <div className="video-player" style={{ padding: '20px', backgroundColor: '#333', color: '#fff', borderRadius: '8px', margin: '20px' }}>
      <h3>{video.title}</h3>
      <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
        {video.type === 'youtube' ? (
          <iframe
            width="100%"
            height="100%"
            src={getYoutubeEmbedUrl(video.url)}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          ></iframe>
        ) : (
          <video
            controls
            autoPlay
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            src={getStreamUrl(video.url)}
          >
            Your browser does not support the video tag.
          </video>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
