import React, { useState } from 'react';
import { FaCalendar, FaMapMarkerAlt, FaClock, FaFilter } from 'react-icons/fa';
import './page-styles.css';

const Events = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const events = [
    {
      id: 1,
      title: 'Sunday Service',
      date: '2026-01-04',
      time: '3:30 PM to 6:00 PM',
      location: 'Ufungamano Building',
      description: 'Join us for worship and an inspiring message',
      category: 'weekly',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'Equip Thursday',
      date: '2026-01-08',
      time: '6:00 PM',
      location: 'Ufungamano Building',
      description: 'Leadership and discipleship training',
      category: 'training',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'ENC Global Summit',
      date: '2026-03-27 to 2026-04-06',
      time: 'All Week',
      location: 'Manilla Convention Center',
      description: 'Mega world summit for every nation churches worldwide',
      category: 'all',
      status: 'upcoming'
    },
    {
      id: 4,
      title: 'Prayer Meeting',
      date: '2023-10-25',
      time: '6:30 PM',
      location: 'Prayer Room',
      description: 'Corporate prayer and intercession',
      category: 'prayer',
      status: 'upcoming'
    },
    {
      id: 5,
      title: 'Harvest Festival',
      date: '2023-10-15',
      time: '4:00 PM',
      location: 'Church Grounds',
      description: 'Annual harvest celebration with food and fellowship',
      category: 'special',
      status: 'past'
    },
    {
      id: 6,
      title: 'Baptism Service',
      date: '2023-10-08',
      time: '2:00 PM',
      location: 'Baptismal Pool',
      description: 'Celebrating new believers in baptism',
      category: 'special',
      status: 'past'
    }
  ];

  const filteredEvents = events.filter(event => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'upcoming') return event.status === 'upcoming';
    if (activeFilter === 'past') return event.status === 'past';
    return event.category === activeFilter;
  });

  const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'past', label: 'Past Events' },
    { id: 'weekly', label: 'Weekly Services' },
    { id: 'training', label: 'Training' },
    { id: 'youth', label: 'Youth' },
    { id: 'prayer', label: 'Prayer' },
    { id: 'special', label: 'Special Events' }
  ];

  return (
    <div className="events-page page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Events</h1>
          <p className="page-subtitle">Join us for worship, fellowship, and growth</p>
        </div>

        {/* Filter Section */}
        <section className="events-filter section">
          <div className="filter-header">
            <FaFilter />
            <h3>Filter Events</h3>
          </div>
          <div className="filter-options">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </section>

        {/* Events Grid */}
        <section className="events-grid-section section">
          <h2 className="section-title">
            {activeFilter === 'all' ? 'All Events' : 
             activeFilter === 'upcoming' ? 'Upcoming Events' :
             activeFilter === 'past' ? 'Past Events' : 
             `${categories.find(c => c.id === activeFilter)?.label}`}
          </h2>
          
          {filteredEvents.length === 0 ? (
            <div className="no-events card">
              <h3>No events found</h3>
              <p>There are no events matching your filter criteria.</p>
            </div>
          ) : (
            <div className="events-container">
              {filteredEvents.map(event => (
                <div key={event.id} className="event-item card">
                  <div className={`event-status ${event.status}`}>
                    {event.status === 'upcoming' ? 'Upcoming' : 'Past'}
                  </div>
                  <div className="event-header">
                    <h3>{event.title}</h3>
                    <div className="event-category">{event.category}</div>
                  </div>
                  
                  <div className="event-details">
                    <div className="event-detail">
                      <FaCalendar />
                      <span>{new Date(event.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                    <div className="event-detail">
                      <FaClock />
                      <span>{event.time}</span>
                    </div>
                    <div className="event-detail">
                      <FaMapMarkerAlt />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <p className="event-description">{event.description}</p>
                  
                  {event.status === 'upcoming' && (
                    <button className="btn">Add to Calendar</button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Regular Schedule */}
        <section className="regular-schedule section">
          <div className="card">
            <h2 className="section-title">Regular Schedule</h2>
            <div className="schedule-grid">
              <div className="schedule-item">
                <h3>Sunday Services</h3>
                <p>3:00PM to 6:00PM</p>
                <p className="schedule-location">Ufungamano building</p>
              </div>
              <div className="schedule-item">
                <h3>Equip Thursday</h3>
                <p>5:00 PM to 7:00 PM</p>
                <p className="schedule-location">Ufungamano building</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Events;