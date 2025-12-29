import React from 'react';
import { FaChalkboardTeacher, FaUsers, FaCalendarCheck, FaBookOpen } from 'react-icons/fa';
import './page-styles.css';

const EquipThursday = () => {
  const equipDetails = {
    title: 'Equip Thursday',
    schedule: 'Every Thursday from 5:00 PM to 7:00 PM',
    location: 'Ufungamano Building, Nairobi',
    description: 'Equip Thursday is our mid-week discipleship and training program designed to equip believers for effective ministry and Christian living.',
  };

  const topics = [
    {
      icon: <FaChalkboardTeacher />,
      title: 'Bible Study',
      description: 'In-depth study of God\'s Word'
    },
    {
      icon: <FaUsers />,
      title: 'Leadership Training',
      description: 'Developing leaders for church and community'
    },
    {
      icon: <FaCalendarCheck />,
      title: 'Practical Ministry',
      description: 'Hands-on training for various ministries'
    },
    {
      icon: <FaBookOpen />,
      title: 'Doctrinal Studies',
      description: 'Understanding core Christian doctrines'
    }
  ];

  const upcomingSessions = [
    {
      date: 'January 08, 2026',
      topic: 'Spiritual Growth',
      speaker: 'Pastor Steven Mzee'
    },
    {
      date: 'January 15, 2026',
      topic: 'Effective Prayer',
      speaker: 'Pastor Steven Mzee'
    },
    {
      date: 'January 22, 2026',
      topic: 'Relationships in Christ',
      speaker: 'Pastor Steven Mzee'
    }
  ];

  return (
    <div className="equip-thursday page">
      <div className="container">
        {/* Hero Section */}
        <div className="page-header">
          <h1 className="page-title">{equipDetails.title}</h1>
          <p className="page-subtitle">{equipDetails.schedule}</p>
          <p className="page-description">{equipDetails.description}</p>
        </div>

        {/* Program Highlights */}
        <section className="section">
          <h2 className="section-title">What to Expect</h2>
          <div className="topics-grid">
            {topics.map((topic, index) => (
              <div key={index} className="topic-card card">
                <div className="topic-icon">{topic.icon}</div>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Sessions */}
        <section className="section">
          <h2 className="section-title">Upcoming Sessions</h2>
          <div className="sessions-list">
            {upcomingSessions.map((session, index) => (
              <div key={index} className="session-item card">
                <div className="session-date">
                  <strong>{session.date}</strong>
                </div>
                <div className="session-details">
                  <h3>{session.topic}</h3>
                  <p className="speaker">Speaker: {session.speaker}</p>
                </div>
                <div className="session-time">
                  <span>5:00 PM - 7:00 PM</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Registration/Info Section */}
        <section className="cta-section section">
          <div className="card">
            <h2>Join Equip Thursday</h2>
            <p>Whether you're a new believer or have been walking with God for years, Equip Thursday has something for you - just come as you are!</p>
            <div className="info-boxes">
              <div className="info-box">
                <h4>Location</h4>
                <p>{equipDetails.location}</p>
              </div>
              <div className="info-box">
                <h4>Time</h4>
                <p>Every Thursday, 5:00 PM - 7:00 PM</p>
              </div>
              <div className="info-box">
                <h4>Contact</h4>
                <p>everynationnairobi@gmail.com</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EquipThursday;