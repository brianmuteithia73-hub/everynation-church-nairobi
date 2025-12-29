import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaClock, FaCar, FaWheelchair, FaWifi } from 'react-icons/fa';
import './page-styles.css';

const Venue = () => {
  const venueInfo = {
    name: 'Every Nation Church Nairobi',
    address: 'Nairobi, Kenya',
    phone: '+254 712 345 678',
    email: 'everynationnairobi@gmail.com',
    coordinates: { lat: -1.2921, lng: 36.8219 }, // Nairobi coordinates
    serviceTimes: [
      { day: 'Sunday', times: ['3:30 PM', '6:00 PM'] },
      { day: 'Thursday', times: ['5:00 PM'] },
    ],
    facilities: [
      { icon: <FaCar />, name: 'Parking', description: 'Ample parking space available' },
      { icon: <FaWheelchair />, name: 'Accessibility', description: 'Wheelchair accessible throughout' },
      { icon: <FaWifi />, name: 'WiFi', description: 'Free WiFi in all areas' }
    ],
    directions: [
      'From Nairobi CBD, take StateHouse Road',
      'Exit at Mamlaka road',
      'Take Mamlaka road',
      'Continue to Ufungamano building'
    ]
  };

  return (
    <div className="venue-page page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Our Venue</h1>
          <p className="page-subtitle">Find us and join our services</p>
        </div>

        {/* Location Info */}
        <section className="location-info section">
          <div className="card">
            <div className="location-header">
              <FaMapMarkerAlt className="location-icon" />
              <h2>Location & Contact</h2>
            </div>
            <div className="location-details">
              <div className="detail-item">
                <h3>Address</h3>
                <p>{venueInfo.address}</p>
              </div>
              <div className="detail-item">
                <h3>Phone</h3>
                <p>{venueInfo.phone}</p>
              </div>
              <div className="detail-item">
                <h3>Email</h3>
                <p>{venueInfo.email}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="map-section section">
          <h2 className="section-title">Find Us on the Map</h2>
          <div className="map-container card">
            <div className="map-placeholder">
              <FaMapMarkerAlt className="map-pin" />
              <p>Interactive map will be displayed here</p>
              <p className="map-coordinates">
                Coordinates: {venueInfo.coordinates.lat}, {venueInfo.coordinates.lng}
              </p>
            </div>
            <div className="map-actions">
              <a 
                href={`https://maps.google.com/?q=${venueInfo.coordinates.lat},${venueInfo.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* Service Times */}
        <section className="service-times-section section">
          <h2 className="section-title">Service Times</h2>
          <div className="times-grid">
            {venueInfo.serviceTimes.map((service, index) => (
              <div key={index} className="time-card card">
                <div className="time-header">
                  <FaClock />
                  <h3>{service.day}</h3>
                </div>
                <div className="time-slots">
                  {service.times.map((time, idx) => (
                    <div key={idx} className="time-slot">
                      {time}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Facilities */}
        <section className="facilities-section section">
          <h2 className="section-title">Facilities & Amenities</h2>
          <div className="facilities-grid">
            {venueInfo.facilities.map((facility, index) => (
              <div key={index} className="facility-card card">
                <div className="facility-icon">
                  {facility.icon}
                </div>
                <h3>{facility.name}</h3>
                <p>{facility.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Directions */}
        <section className="directions-section section">
          <div className="card">
            <h2 className="section-title">Getting Here</h2>
            <div className="directions-content">
              <div className="directions-list">
                <h3>Driving Directions:</h3>
                <ol>
                  {venueInfo.directions.map((direction, index) => (
                    <li key={index}>{direction}</li>
                  ))}
                </ol>
              </div>
              <div className="parking-info">
                <h3>Parking Information:</h3>
                <ul>
                  <li>Free parking available on premises</li>
                  <li>Designated parking for visitors</li>
                  <li>Accessible parking near main entrance</li>
                  <li>Security personnel on duty during services</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* First Time Visitors */}
        <section className="visitors-section section">
          <div className="card">
            <h2 className="section-title">First Time Visitors</h2>
            <div className="visitors-info">
              <div className="visitor-tip">
                <h3>What to Expect</h3>
                <p>Our services typically last 2.5 hours and include worship, prayer, and biblical teaching.</p>
              </div>
              <div className="visitor-tip">
                <h3>Dress Code</h3>
                <p>Come as you are! Most people dress in smart casual attire.</p>
              </div>
              <div className="visitor-tip">
                <h3>Children's Ministry</h3>
                <p>We have age-appropriate programs for children during all Sunday services.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Venue;