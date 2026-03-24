import React from 'react';

const VideoList = ({ videos, onSelectVideo }) => {
  return (
    <div className="video-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', padding: '20px' }}>
      {videos.map((video) => (
        <div
          key={video._id}
          className="video-item"
          onClick={() => onSelectVideo(video)}
          style={{ cursor: 'pointer', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}
        >
          <img src={video.thumbnail} alt={video.title} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
          <div style={{ padding: '10px' }}>
            <h4 style={{ margin: '0', fontSize: '14px' }}>{video.title}</h4>
            <p style={{ margin: '5px 0 0', fontSize: '12px', color: '#666' }}>{video.type}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoList;
