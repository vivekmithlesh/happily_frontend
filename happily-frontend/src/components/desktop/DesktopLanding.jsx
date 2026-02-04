import React from 'react';
import './DesktopLanding.css';

// IMAGES
const AVATAR_URL = "/baddie.png"; 
const STICKER_MAKE_IT_HAPPEN = "/make.png"; 
const STICKER_BOARD = "/baddieonboard.png"; 
const STICKER_BRATZ = "/baddie2.png";

const DesktopLanding = ({ onLogin }) => {
  return (
    <div className="app-container desktop-mode">
      <nav className="navbar">
        <div className="site-url" onClick={() => window.location.reload()}>dateabaddie.com</div>
        <div className="nav-links">
          <span className="nav-item">home.</span>
          <span className="nav-item" onClick={onLogin}>live_date</span>
        </div>
      </nav>

      <div className="hero-section">
        <div className="left-content">
          <div className="header-group">
            <img src={STICKER_BOARD} className="sticker-small" alt="Board" />
            <p className="presents-text">date a baddie presents</p>
          </div>
          
          <h1 className="main-title">Baddie Patao<br />Yojna</h1>
          <p className="motto-text">motto: rabba usko bhi mujse ishq kara de</p>
          
          <img src={STICKER_BRATZ} className="sticker-baddie" alt="Bratz" />
          <div className="sticker-zone"><img src={STICKER_MAKE_IT_HAPPEN} className="sticker-img" alt="Make it happen" /></div>

          <div className="retro-btn-container">
            <button className="custom-google-btn" onClick={onLogin}>
              <span>💐</span> <span style={{color: '#4285F4', fontWeight:'bold'}}>G</span> sign in
            </button>
            <div className="arrow-doodle">live speed dating ⤴</div>
          </div>
        </div>

        <div className="right-content">
          <img src={AVATAR_URL} className="hero-avatar" alt="Avatar" />
        </div>
      </div>
    </div>
  );
};

export default DesktopLanding;