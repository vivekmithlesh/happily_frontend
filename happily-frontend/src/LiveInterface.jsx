import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import './LiveInterface.css'; 

// 🟢 SETTING: Change this to "https://dateabaddie.com" when deploying!
// 🟢 ADD THIS BLOCK:
// If we are in production, use the domain from the browser (e.g., https://dateabaddie.com)
// If we are on localhost, use port 3001.
const SERVER_URL = import.meta.env.PROD 
    ? window.location.origin // Automatically grabs "https://your-site.com"
    : "http://localhost:3001";
// STUN Servers (Google's free ones) - Critical for Video!
const ICE_SERVERS = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
};

const GoogleAd = ({ mobile }) => (
    <div style={{
        width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', 
        fontFamily: 'VT323', fontSize: mobile ? '1.5rem' : '1.2rem', color: '#666'
    }}>
        google ads
    </div>
);

const LiveInterface = ({ user, profile }) => {
  const [status, setStatus] = useState("idle"); 
  const [credits, setCredits] = useState(null);
  const [isUnlimited, setIsUnlimited] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
  const [cameraReady, setCameraReady] = useState(false);

  const socketRef = useRef();
  const localVideoRef = useRef();
  const remoteVideoRef = useRef();
  const peerRef = useRef();
  const localStreamRef = useRef();

  // --- 1. INITIAL SETUP ---
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', handleResize);

    // 🟢 Connect with Cookies (JWT)
    socketRef.current = io(SERVER_URL, {
        withCredentials: true,
        transports: ['websocket', 'polling']
    });

    // 🟢 Get Camera Stream with PREMIUM AUDIO settings
    navigator.mediaDevices.getUserMedia({ 
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" }, 
        // 🎙️ UPDATED: Premium Audio Config
        audio: { 
            echoCancellation: true, 
            noiseSuppression: true, 
            autoGainControl: true, // Prevents volume spikes
            sampleRate: 48000,     // CD Quality Audio
            sampleSize: 16,
            channelCount: 1        // Mono is better for voice clarity
        } 
    }).then((stream) => {
        console.log("✅ Camera & Premium Audio Loaded!");
        localStreamRef.current = stream;
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        setCameraReady(true);
    }).catch(err => {
        console.error("❌ Camera Error:", err);
        alert("Please allow camera access to use the app.");
    });

    // --- SOCKET LISTENERS ---
    socketRef.current.on("connect", () => console.log("✅ Socket Connected to Server"));
    socketRef.current.on("connect_error", (err) => console.error("❌ Socket Auth Error:", err.message));
    
    socketRef.current.on("update_user_status", (data) => {
        if (data.credits !== undefined) setCredits(data.credits);
        if (data.isUnlimited) setIsUnlimited(true);
    });

    socketRef.current.on("match_found", ({ roomID, initiator }) => {
        console.log(`✅ MATCH FOUND! Room: ${roomID} | Am I Initiator? ${initiator}`);
        setStatus("connected");
        initiateWebRTC(roomID, initiator);
    });

    // WebRTC Signals
    socketRef.current.on("offer", handleReceiveOffer);
    socketRef.current.on("answer", handleReceiveAnswer);
    socketRef.current.on("ice-candidate", handleNewICECandidate);
    
    // Disconnects
    socketRef.current.on("partner_left", () => { console.log("👋 Partner Left"); handleNext(); });
    socketRef.current.on("force_skip", () => { console.log("⏱ Time Limit Reached"); handleNext(); });

    return () => {
        if (socketRef.current) socketRef.current.disconnect();
        window.removeEventListener('resize', handleResize);
        if (localStreamRef.current) localStreamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  // --- 2. LOGIC ---
  const joinQueue = () => {
    if (!user || !profile || !cameraReady) return;
    
    console.log("🔍 Joining Queue...");
    setStatus("searching");

    const targetInterest = profile.gender === 'boy' ? 'girl' : 'boy';

    socketRef.current.emit("join_queue", { 
        gender: profile.gender, 
        lookingFor: targetInterest 
    });
  };

  const handleNext = () => {
    console.log("⏭ Skipping to next...");
    if (peerRef.current) { 
        peerRef.current.close(); 
        peerRef.current = null; 
    }
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    
    socketRef.current.emit("skip_chat");
    joinQueue();
  };

  // --- 3. WEBRTC HANDSHAKE ---
  const initiateWebRTC = (roomID, initiator) => {
    const peer = new RTCPeerConnection(ICE_SERVERS);
    peerRef.current = peer;
    
    if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => peer.addTrack(track, localStreamRef.current));
    } else {
        console.error("❌ CRITICAL: No Local Stream found when match started!");
    }

    peer.ontrack = (event) => { 
        console.log("🎥 Remote Stream Received!");
        if (remoteVideoRef.current) {
            remoteVideoRef.current.srcObject = event.streams[0]; 
        }
    };

    peer.onicecandidate = (event) => { 
        if (event.candidate) {
            socketRef.current.emit("ice-candidate", { target: roomID, candidate: event.candidate }); 
        }
    };

    if (initiator) {
        peer.createOffer().then(offer => {
            peer.setLocalDescription(offer);
            socketRef.current.emit("offer", { target: roomID, sdp: offer });
            console.log("📡 Offer Sent");
        });
    }
  };

  const handleReceiveOffer = (data) => {
    console.log("📨 Offer Received");
    const peer = new RTCPeerConnection(ICE_SERVERS);
    peerRef.current = peer;
    
    if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach(track => peer.addTrack(track, localStreamRef.current));
    }

    peer.ontrack = (event) => { 
        console.log("🎥 Remote Stream Received (from Offer)!");
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = event.streams[0]; 
    };

    peer.onicecandidate = (event) => { 
        if (event.candidate) socketRef.current.emit("ice-candidate", { target: data.target, candidate: event.candidate }); 
    };

    peer.setRemoteDescription(new RTCSessionDescription(data.sdp));
    
    peer.createAnswer().then(answer => { 
        peer.setLocalDescription(answer); 
        socketRef.current.emit("answer", { target: data.target, sdp: answer }); 
        console.log("📡 Answer Sent");
    });
  };

  const handleReceiveAnswer = (data) => { 
      console.log("📨 Answer Received");
      if (peerRef.current) peerRef.current.setRemoteDescription(new RTCSessionDescription(data.sdp)); 
  };
  
  const handleNewICECandidate = (candidate) => { 
      if (peerRef.current) peerRef.current.addIceCandidate(new RTCIceCandidate(candidate)); 
  };

  // --- 4. RENDER ---
  if (isMobile) {
    return (
        <div className="mobile-live-container">
            <div className="mobile-live-header">
                <span className="red-dot">.</span> live tv 
                <span style={{marginLeft:'auto', fontSize:'1.2rem'}}>
                    {isUnlimited ? '∞' : `credits: ${credits??0}`}
                </span>
            </div>

            <div className="mobile-tv-frame">
                {status === "connected" ? (
                    <video ref={remoteVideoRef} autoPlay playsInline className="stranger-video" />
                ) : (
                    <div style={{textAlign: 'center', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px'}}>
                        <h2 className="tv-status-text" style={{color:'white'}}>
                            {status === "searching" ? "SEARCHING..." : "READY?"}
                        </h2>
                        {status === "idle" && (
                            <button 
                                className="mobile-next-btn" 
                                style={{position:'relative', bottom:0, left:0, opacity: cameraReady ? 1 : 0.5}} 
                                onClick={joinQueue}
                                disabled={!cameraReady}
                            >
                               {cameraReady ? "START" : "LOADING..."}
                            </button>
                        )}
                    </div>
                )}

                {status !== "idle" && (
                    <div className="mobile-controls-layer">
                        {status === "connected" && (
                            <button className="mobile-next-btn" onClick={handleNext}>next diva</button>
                        )}
                        <div className="mobile-pip-box">
                            <video ref={localVideoRef} autoPlay playsInline muted className="pip-video" />
                        </div>
                    </div>
                )}
            </div>
            <div className="mobile-ad-banner"><GoogleAd mobile={true} /></div>
        </div>
    );
  }

  // DESKTOP LAYOUT
  return (
    <div className="live-interface">
      <div className="live-header">
        <div style={{display:'flex', alignItems:'center'}}>
            <span className="red-dot">.</span> live tv
        </div>
        <div style={{color: credits <= 3 && !isUnlimited ? 'red' : 'black', fontWeight: 'bold'}}>
            {isUnlimited ? <span style={{color:'#ff00ff'}}>✨ INFINITY MODE</span> : `credits: ${credits !== null ? credits : '...'}`}
        </div>
      </div>

      <div className="live-grid">
        <div className="tv-frame">
          {status === "connected" ? (
              <>
                 <video ref={remoteVideoRef} autoPlay playsInline className="stranger-video" />
                 <button className="next-btn" onClick={handleNext}>next diva</button>
              </>
          ) : (
              <div style={{textAlign: 'center', display:'flex', flexDirection:'column', gap:'15px'}}>
                  <h2 className="tv-status-text">
                    {status === "searching" ? "SEARCHING..." : "READY?"}
                  </h2>
                  {status === "idle" && (
                      <button 
                        className="next-btn" 
                        style={{position:'relative', margin:'auto', opacity: cameraReady ? 1 : 0.5}} 
                        onClick={joinQueue}
                        disabled={!cameraReady}
                      >
                          {cameraReady ? "START SEARCH" : "LOADING CAMERA..."}
                      </button>
                  )}
              </div>
          )}
        </div>

        <div className="sidebar">
          <div className="ad-box"><GoogleAd /></div>
          <div className="local-video-box">
              <video ref={localVideoRef} autoPlay playsInline muted className="my-video" />
              <div className="you-label">you</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveInterface;