import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { GoogleOAuthProvider } from '@react-oauth/google';

// 🔴 PASTE YOUR COPIED GOOGLE CLIENT ID BELOW 🔴
const clientId = "474228781937-6b6rbln58b45u70ullq5l2pt1c1ml6un.apps.googleusercontent.com";

ReactDOM.createRoot(document.getElementById('root')).render(
  
    <GoogleOAuthProvider clientId={clientId}>
      <App />
    </GoogleOAuthProvider>
)