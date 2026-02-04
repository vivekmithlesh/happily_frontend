import React, { useState, useEffect } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import DesktopLanding from './components/desktop/DesktopLanding';
import MobileLanding from './components/mobile/MobileLanding';
import LiveInterface from './LiveInterface';
import ProfileSetup from './ProfileSetup';
import './App.css';

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1000);
  const [user, setUser] = useState(null);       
  const [profile, setProfile] = useState(null); 

  // Handle Screen Resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1000);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 🟢 FIXED LOGIN LOGIC
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log("✅ Google Access Token received. Verifying with Backend...");
      try {
        // 1. Determine Backend URL (Auto-switches between Production and Localhost)
        const domain = import.meta.env.PROD 
          ? window.location.origin 
          : "http://localhost:3001";

        const apiUrl = `${domain}/api/auth/google`;

        // 2. Send Access Token to YOUR Backend with Credentials enabled for Cookies
        const res = await axios.post(
          apiUrl, 
          { access_token: tokenResponse.access_token },
          { withCredentials: true } 
        );

        // 3. Backend verified it & sent back User Data + Cookie
        console.log("✅ Login Verified:", res.data.user);
        setUser(res.data.user); 
        
      } catch (error) {
        console.error("❌ Backend Login Failed:", error);
        alert("Login failed on the server. Check console.");
      }
    },
    onError: error => console.log('❌ Google Login Failed:', error)
  });

  const handleProfileComplete = (profileData) => {
      setProfile(profileData); 
  };

  // --- RENDER LOGIC ---

  // 1. Not Logged In? Show Landing Page
  if (!user) {
    return isMobile 
      ? <MobileLanding onLogin={login} /> 
      : <DesktopLanding onLogin={login} />;
  }

  // 2. Logged In but No Profile? Show Setup
  if (user && !profile) {
     return <ProfileSetup onComplete={handleProfileComplete} />;
  }

  // 3. All Good? Show Live TV
  return <LiveInterface user={user} profile={profile} />;
}

export default App;