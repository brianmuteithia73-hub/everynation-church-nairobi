import React, { useState } from 'react';
import { FaPhotoVideo, FaImage, FaVideo, FaDownload, FaCalendarAlt } from 'react-icons/fa';
import './page-styles.css';

const MediaGallery = () => {
  const [activeTab, setActiveTab] = useState('photos');

  const photoAlbums = [
    {
      id: 1,
      title: 'Sunday Service October 2023',
      date: 'October 15, 2023',
      coverImage: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      count: 45
    },
    {
      id: 2,
      title: 'Youth Camp 2023',
      date: 'September 30, 2023',
      coverImage: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      count: 120
    },
    {
      id: 3,
      title: 'Baptism Service',
      date: 'August 20, 2023',
      coverImage: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      count: 38
    }
  ];

  const videoCategories = [
    {
      id: 1,
      title: 'Sunday Sermons',
      description: 'Weekly messages from our pastors',
      videos: [
        { id: 1, title: 'Living by Faith', date: 'Oct 22, 2023', duration: '45:22' },
        { id: 2, title: 'The Power of Prayer', date: 'Oct 15, 2023', duration: '52:18' }
      ]
    },
    {
      id: 2,
      title: 'Testimonies',
      description: 'Stories of changed lives',
      videos: [
        { id: 3, title: 'From Addiction to Freedom', date: 'Sep 30, 2023', duration: '18:45' }
      ]
    }
  ];

  return (
    <div className="media-gallery page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Photos & Videos</h1>
          <p className="page-subtitle">Relive our moments of worship, fellowship, and ministry</p>
        </div>

        {/* Tab Navigation */}
        <div className="media-tabs">
          <button 
            className={`tab-btn ${activeTab === 'photos' ? 'active' : ''}`}
            onClick={() => setActiveTab('photos')}
          >
            <FaImage /> Photo Gallery
          </button>
          <button 
            className={`tab-btn ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
          >
            <FaVideo /> Video Library
          </button>
          <button 
            className={`tab-btn ${activeTab === 'downloads' ? 'active' : ''}`}
            onClick={() => setActiveTab('downloads')}
          >
            <FaDownload /> Resources
          </button>
        </div>

        {/* Photos Tab */}
        {activeTab === 'photos' && (
          <section className="photos-section section">
            <h2 className="section-title">Photo Albums</h2>
            <div className="albums-grid">
              {photoAlbums.map(album => (
                <div key={album.id} className="album-card card">
                  <div 
                    className="album-cover"
                    style={{backgroundImage: `url(${album.coverImage})`}}
                  >
                    <div className="album-overlay">
                      <span className="photo-count">{album.count} photos</span>
                    </div>
                  </div>
                  <div className="album-info">
                    <h3>{album.title}</h3>
                    <div className="album-meta">
                      <FaCalendarAlt />
                      <span>{album.date}</span>
                    </div>
                    <button className="btn btn-secondary">View Album</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Videos Tab */}
        {activeTab === 'videos' && (
          <section className="videos-section section">
            <h2 className="section-title">Video Library</h2>
            {videoCategories.map(category => (
              <div key={category.id} className="video-category">
                <h3>{category.title}</h3>
                <p className="category-description">{category.description}</p>
                <div className="videos-list">
                  {category.videos.map(video => (
                    <div key={video.id} className="video-item card">
                      <div className="video-thumbnail">
                        <FaPhotoVideo />
                      </div>
                      <div className="video-details">
                        <h4>{video.title}</h4>
                        <div className="video-meta">
                          <span>{video.date}</span>
                          <span>{video.duration}</span>
                        </div>
                        <button className="btn">Watch Now</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Downloads Tab */}
        {activeTab === 'downloads' && (
          <section className="downloads-section section">
            <h2 className="section-title">Resources</h2>
            <div className="resources-grid">
              <div className="resource-card card">
                <h3>Sermon Notes</h3>
                <p>Download notes from recent messages</p>
                <button className="btn">Download PDF</button>
              </div>
              <div className="resource-card card">
                <h3>Worship Songs</h3>
                <p>Lyrics and chords for our worship songs</p>
                <button className="btn">View Songs</button>
              </div>
              <div className="resource-card card">
                <h3>Event Media</h3>
                <p>Photos and videos from past events</p>
                <button className="btn">Browse Media</button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MediaGallery;