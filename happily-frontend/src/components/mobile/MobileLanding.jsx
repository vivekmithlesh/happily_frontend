import React from 'react';
import './MobileLanding.css';

const MobileLanding = ({ onLogin }) => {
  return (
    <div className="mobile-page">
      <div className="mobile-frame">
        {/* Header */}
        <div className="mobile-url">dateabaddie.com</div>
        <div className="mobile-nav">
          <span>home.</span>
          <span>live_date</span>
        </div>

        {/* Logo */}
        <div className="mobile-logo-group">
          <img src="/baddieonboard.png" className="sticker-diamond" alt="Logo" />
          <p className="presents-text-mobile">date a baddie presents</p>
        </div>

        {/* Title */}
        <h1 className="mobile-title">Baddie Patao Yojna</h1>

        <div className="mobile-hero-area">
          {/* Background Image */}
          <img src="/baddie.png" className="img-boxing" alt="Boxing Baddie" />

          {/* Texts */}
          <p className="mobile-motto">motto: rabba usko bhi mujse ishq kara de</p>
          <img src="/baddie2.png" className="sticker-bratz" alt="Small Girl" />
          <p className="mobile-footer-text">oye maan ja ab . jaisa chahegi tu vaisa ban jaunga mein.</p>
          
          {/* Make It Happen Sticker */}
          <img src="/make.png" className="sticker-make" alt="Make it happen" />
        </div>

        {/* Google Button */}
        <button className="mobile-signin-btn" onClick={onLogin}>
          {/* Using a reliable CDN link for the Google G Logo */}
          <img 
            src="https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png" 
            width="30" 
            alt="G" 
          />
          sign in
        </button>
      </div>
    </div>
  );
};

export default MobileLanding;