import React from 'react';
import { FaFacebook, FaInstagram, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const contactInfo = {
    address: 'Nairobi, Kenya',
    phone: '+254 745299395',
    email: 'everynationnairobi@gmail.com',
    facebook: 'https://facebook.com/enairobi',
    instagram: 'https://instagram.com/enairobi',
    youtube: 'https://youtube.com/enairobi'
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Every Nation Church Nairobi</h3>
            <p className="footer-description">
              We exist to love and honour God, love people, makle disciples who will in turn transform society.
            </p>
            <div className="social-links">
              <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer">
                <FaFacebook />
              </a>
              <a href={contactInfo.instagram} target="@everynation_nairobi" rel="noopener noreferrer">
                <FaInstagram />
              </a>
              <a href={contactInfo.youtube} target="_blank" rel="noopener noreferrer">
                <FaYoutube />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Contact Information</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt />
                <span>{contactInfo.address}</span>
              </div>
              <div className="contact-item">
                <FaPhone />
                <span>{contactInfo.phone}</span>
              </div>
              <div className="contact-item">
                <FaEnvelope />
                <span>{contactInfo.email}</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Service Times</h4>
            <ul className="service-times">
              <li>Sunday: 3:00 PM to 6:00 PM</li>
              <li>Equip Thursday: 5:00 PM to 7:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Every Nation Church Nairobi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;