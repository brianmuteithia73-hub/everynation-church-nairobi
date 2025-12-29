import React, { useState } from 'react';
import { FaUpload, FaEdit, FaTrash, FaSave, FaImage, FaVideo } from 'react-icons/fa';
import './page-styles.css';

const AdminPanel = ({ updateBackground }) => {
  const [activeTab, setActiveTab] = useState('events');
  const [backgroundUrl, setBackgroundUrl] = useState('');

  const sampleEvents = [
    { id: 1, title: 'Sunday Service', date: '2023-10-29', time: '9:00 AM', status: 'upcoming' },
    { id: 2, title: 'Equip Thursday', date: '2023-10-26', time: '6:00 PM', status: 'upcoming' },
    { id: 3, title: 'Youth Night', date: '2023-10-20', time: '7:00 PM', status: 'past' },
  ];

  const [events, setEvents] = useState(sampleEvents);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    description: ''
  });

  const handleBackgroundUpdate = () => {
    if (backgroundUrl) {
      updateBackground(backgroundUrl);
      alert('Background image updated successfully!');
    }
  };

  const handleAddEvent = () => {
    if (newEvent.title && newEvent.date) {
      const event = {
        id: events.length + 1,
        ...newEvent,
        status: 'upcoming'
      };
      setEvents([...events, event]);
      setNewEvent({ title: '', date: '', time: '', description: '' });
      alert('Event added successfully!');
    } else {
      alert('Please fill in the required fields (Title and Date)');
    }
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(event => event.id !== id));
      alert('Event deleted successfully!');
    }
  };

  return (
    <div className="admin-panel page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Admin Panel</h1>
          <p className="page-subtitle">Manage website content and media</p>
        </div>

        {/* Admin Tabs */}
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            Manage Events
          </button>
          <button 
            className={`tab-btn ${activeTab === 'media' ? 'active' : ''}`}
            onClick={() => setActiveTab('media')}
          >
            Upload Media
          </button>
          <button 
            className={`tab-btn ${activeTab === 'background' ? 'active' : ''}`}
            onClick={() => setActiveTab('background')}
          >
            Change Background
          </button>
        </div>

        {/* Events Management */}
        {activeTab === 'events' && (
          <section className="admin-section section">
            <h2 className="section-title">Manage Events</h2>
            
            {/* Add New Event Form */}
            <div className="admin-card card">
              <h3>Add New Event</h3>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Event Title *"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  required
                />
                <div className="form-row">
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                    required
                  />
                  <input
                    type="time"
                    placeholder="Time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                  />
                </div>
                <textarea
                  placeholder="Event Description"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                />
                <button className="btn" onClick={handleAddEvent}>
                  <FaSave /> Add Event
                </button>
              </div>
            </div>

            {/* Events List */}
            <div className="admin-card card">
              <h3>Existing Events</h3>
              <div className="events-table">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map(event => (
                      <tr key={event.id}>
                        <td>{event.title}</td>
                        <td>{event.date}</td>
                        <td>{event.time || 'N/A'}</td>
                        <td>
                          <span className={`status-badge ${event.status}`}>
                            {event.status}
                          </span>
                        </td>
                        <td className="actions">
                          <button className="btn-icon">
                            <FaEdit />
                          </button>
                          <button 
                            className="btn-icon delete"
                            onClick={() => handleDeleteEvent(event.id)}
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Media Upload */}
        {activeTab === 'media' && (
          <section className="admin-section section">
            <h2 className="section-title">Upload Media</h2>
            
            <div className="upload-options">
              <div className="upload-card card">
                <FaImage className="upload-icon" />
                <h3>Upload Photos</h3>
                <div className="upload-form">
                  <input type="file" multiple accept="image/*" />
                  <input type="text" placeholder="Album Title" />
                  <textarea placeholder="Album Description" />
                </div>
                <button className="btn">
                  <FaUpload /> Upload Photos
                </button>
              </div>
              
              <div className="upload-card card">
                <FaVideo className="upload-icon" />
                <h3>Upload Videos</h3>
                <div className="upload-form">
                  <input type="file" accept="video/*" />
                  <input type="text" placeholder="Video Title" />
                  <textarea placeholder="Video Description" />
                </div>
                <button className="btn">
                  <FaUpload /> Upload Video
                </button>
              </div>
            </div>

            <div className="admin-card card">
              <h3>Recent Uploads</h3>
              <p>Your uploaded content will appear here.</p>
            </div>
          </section>
        )}

        {/* Background Change */}
        {activeTab === 'background' && (
          <section className="admin-section section">
            <h2 className="section-title">Change Background Image</h2>
            
            <div className="admin-card card">
              <h3>Update Website Background</h3>
              <div className="form-group">
                <label htmlFor="bg-url">Background Image URL:</label>
                <input
                  id="bg-url"
                  type="text"
                  placeholder="https://example.com/your-image.jpg"
                  value={backgroundUrl}
                  onChange={(e) => setBackgroundUrl(e.target.value)}
                />
                <p className="help-text">
                  Enter a URL for the background image. Make sure it's a high-quality image (min. 1920x1080).
                </p>
                <button className="btn" onClick={handleBackgroundUpdate}>
                  Update Background
                </button>
              </div>
              
              <div className="preview-section">
                <h4>Current Background Preview:</h4>
                <div className="background-preview"></div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;