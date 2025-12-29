import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaPray, FaUsers, FaArrowRight } from 'react-icons/fa';
import './Home.css';
import './page-styles.css';

const Home = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Sunday Service',
      date: 'Every Sunday',
      time: '3:30 PM to 6:00 PM',
      description: 'Join us for worship and the Word'
    },
    {
      id: 2,
      title: 'Equip Thursday',
      date: 'This Thursday',
      time: '5:00 PM',
      description: 'Leadership training and discipleship'
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to Every Nation Church Nairobi</h1>
            <p className="hero-subtitle">
              We exist to love and honour God, love people, make disciples who will in turn transform society.
            </p>
            <div className="hero-buttons">
              <Link to="/events" className="btn">
                <FaCalendarAlt /> View Events
              </Link>
              <Link to="/giving" className="btn btn-secondary">
                <FaPray /> Give Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="quick-info section">
        <div className="container">
          <div className="info-cards">
            <div className="info-card card">
              <FaUsers className="info-icon" />
              <h3>Join Our Community</h3>
              <p>Connect with believers and grow together in faith and fellowship.</p>
            </div>
            <div className="info-card card">
              <FaCalendarAlt className="info-icon" />
              <h3>Weekly Services</h3>
              <p>Sunday services at 3:30 PM to 6:00 PM. Wednesday Bible study at 5:00 PM.</p>
            </div>
            <div className="info-card card">
              <FaPray className="info-icon" />
              <h3>Make a Difference</h3>
              <p>Partner with us in ministry through your prayers and giving.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="events-preview section">
        <div className="container">
          <h2 className="section-title">Upcoming Events</h2>
          <div className="events-grid">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="event-card card">
                <h3>{event.title}</h3>
                <div className="event-meta">
                  <span className="event-date">{event.date}</span>
                  <span className="event-time">{event.time}</span>
                </div>
                <p>{event.description}</p>
                <Link to="/events" className="event-link">
                  Learn More <FaArrowRight />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/events" className="btn">View All Events</Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta section">
        <div className="container">
          <div className="cta-content">
            <h2>Join Us This Sunday</h2>
            <p>Experience God's presence and connect with our church family.</p>
            <Link to="/venue" className="btn btn-secondary">Find Our Location</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;