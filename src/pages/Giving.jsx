import React, { useState } from 'react';
import { FaDonate, FaCreditCard, FaMobileAlt, FaHandHoldingHeart, FaUniversity } from 'react-icons/fa';
import './page-styles.css';

const Giving = () => {
  const [donationAmount, setDonationAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('mpesa');

  const givingMethods = [
    {
      id: 'mpesa',
      name: 'M-Pesa',
      icon: <FaMobileAlt />,
      details: 'Paybill: 123456\nAccount: Your Name',
      instructions: 'Go to M-Pesa, select Paybill, enter business number 123456, account number: your name'
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: <FaUniversity />, // Using FaUniversity instead of FaBank
      details: 'Bank: Equity Bank\nAccount: Every Nation Church\nAccount No: 1234567890',
      instructions: 'Transfer to Equity Bank, Account Name: Every Nation Church, Account Number: 1234567890'
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: <FaCreditCard />,
      details: 'Secure online payment',
      instructions: 'Enter your card details below for a secure transaction'
    }
  ];

  const presetAmounts = [500, 1000, 2000, 5000, 10000];

  const handleDonationSubmit = (e) => {
    e.preventDefault();
    if (!donationAmount) {
      alert('Please enter a donation amount');
      return;
    }
    alert(`Thank you for your donation of KSh ${donationAmount}! You will be redirected to payment.`);
    // In a real app, you would integrate with a payment gateway here
  };

  return (
    <div className="giving-page page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Giving</h1>
          <p className="page-subtitle">Partner with us in ministry</p>
        </div>

        {/* Introduction */}
        <section className="giving-intro section">
          <div className="card">
            <div className="intro-content">
              <FaHandHoldingHeart className="intro-icon" />
              <h2>Your Generosity Makes a Difference</h2>
              <p>
                Your giving enables us to spread the Gospel, support missions, care for our community, 
                and maintain our ministry facilities. Every contribution, no matter the size, helps us 
                fulfill our mission of making disciples.
              </p>
            </div>
          </div>
        </section>

        {/* Giving Methods */}
        <section className="giving-methods section">
          <h2 className="section-title">Ways to Give</h2>
          <div className="methods-grid">
            {givingMethods.map(method => (
              <div 
                key={method.id} 
                className={`method-card card ${selectedMethod === method.id ? 'selected' : ''}`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <div className="method-icon">
                  {method.icon}
                </div>
                <h3>{method.name}</h3>
                <div className="method-details">
                  <p>{method.details}</p>
                </div>
                <div className="method-instructions">
                  <p>{method.instructions}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Donation Form */}
        <section className="donation-form-section section">
          <div className="card">
            <h2 className="section-title">Make a Donation</h2>
            
            <form className="donation-form" onSubmit={handleDonationSubmit}>
              <div className="form-group">
                <label htmlFor="amount">Donation Amount (KSh)</label>
                <input
                  type="number"
                  id="amount"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  placeholder="Enter amount"
                  min="100"
                  required
                />
                
                <div className="preset-amounts">
                  {presetAmounts.map(amount => (
                    <button
                      key={amount}
                      type="button"
                      className="amount-btn"
                      onClick={() => setDonationAmount(amount)}
                    >
                      KSh {amount.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="method">Payment Method</label>
                <div className="method-select">
                  {givingMethods.map(method => (
                    <button
                      key={method.id}
                      type="button"
                      className={`method-select-btn ${selectedMethod === method.id ? 'active' : ''}`}
                      onClick={() => setSelectedMethod(method.id)}
                    >
                      {method.icon}
                      <span>{method.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="purpose">Purpose of Donation (Optional)</label>
                <select id="purpose">
                  <option value="">General Offering</option>
                  <option value="missions">Missions</option>
                  <option value="building">Building Fund</option>
                  <option value="benevolence">Benevolence Fund</option>
                  <option value="youth">Youth Ministry</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="name">Your Name (Optional)</label>
                <input type="text" id="name" placeholder="For our records" />
              </div>

              <button type="submit" className="btn donate-btn">
                <FaDonate /> Give {donationAmount ? donationAmount.toLocaleString() : 'Any Amount'}
              </button>
            </form>
          </div>
        </section>

        {/* Giving Principles */}
        <section className="principles-section section">
          <h2 className="section-title">Biblical Principles of Giving</h2>
          <div className="principles-grid">
            <div className="principle-card card">
              <h3>Cheerful Giving</h3>
              <p>"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." - 2 Corinthians 9:7</p>
            </div>
            <div className="principle-card card">
              <h3>First Fruits</h3>
              <p>"Honor the LORD with your wealth, with the firstfruits of all your crops." - Proverbs 3:9</p>
            </div>
            <div className="principle-card card">
              <h3>Storehouse Tithing</h3>
              <p>"Bring the whole tithe into the storehouse, that there may be food in my house." - Malachi 3:10</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Giving;