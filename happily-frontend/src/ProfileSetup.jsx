import React, { useState } from 'react';
import './ProfileSetup.css'; // Import the new CSS file

const ProfileSetup = ({ onComplete }) => {
  const [gender, setGender] = useState("");
  const [flag, setFlag] = useState("green");

  const handleSubmit = () => {
    if (!gender) return alert("Please select your gender!");
    
    // Auto-set interest based on gender (Basic Logic)
    const lookingFor = gender === 'boy' ? 'girl' : 'boy';
    
    // Send data to parent
    onComplete({ gender, lookingFor, flag });
  };

  return (
    <div className="profile-container">
      <div className="id-card">
        <h1 className="id-title">ID CARD</h1>
        <p className="id-subtitle">One-time setup for lifetime access.</p>

        {/* 1. GENDER SELECTION */}
        <div className="input-group">
            <label className="input-label">I am a:</label>
            <div className="btn-row">
                <button 
                  className={`selection-btn ${gender === 'boy' ? 'active' : ''}`}
                  onClick={() => setGender('boy')}
                >
                  BOY 👦
                </button>
                <button 
                  className={`selection-btn ${gender === 'girl' ? 'active' : ''}`}
                  onClick={() => setGender('girl')}
                >
                  GIRL 👧
                </button>
            </div>
        </div>

        {/* 2. VIBE SELECTION (Flag) */}
        <div className="input-group">
            <label className="input-label">My Vibe:</label>
            <div className="btn-row">
                <button 
                  className={`selection-btn green-flag ${flag === 'green' ? 'active' : ''}`}
                  onClick={() => setFlag('green')}
                >
                  GREEN FLAG 🟢
                </button>
                <button 
                  className={`selection-btn red-flag ${flag === 'red' ? 'active' : ''}`}
                  onClick={() => setFlag('red')}
                >
                  RED FLAG 🚩
                </button>
            </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button onClick={handleSubmit} className="submit-btn">
            ENTER LOBBY -
        </button>

      </div>
    </div>
  );
};

export default ProfileSetup;