import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom'; // Change BrowserRouter to HashRouter
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import EquipThursday from './pages/EquipThursday';
import MediaGallery from './pages/MediaGallery';
import AdminPanel from './pages/AdminPanel';
import Events from './pages/Events';
import Giving from './pages/Giving';
import Venue from './pages/Venue';
import './App.css';

function App() {
  const [backgroundImage, setBackgroundImage] = useState(
    'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
  );

  const updateBackground = (newImage) => {
    setBackgroundImage(newImage);
  };

  return (
    <Router> {/* This is now HashRouter */}
      <div className="App">
        <div 
          className="background-container"
          style={{backgroundImage: `url(${backgroundImage})`}}
        ></div>
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/equip-thursday" element={<EquipThursday />} />
            <Route path="/media" element={<MediaGallery />} />
            <Route path="/admin" element={<AdminPanel updateBackground={updateBackground} />} />
            <Route path="/events" element={<Events />} />
            <Route path="/giving" element={<Giving />} />
            <Route path="/venue" element={<Venue />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;