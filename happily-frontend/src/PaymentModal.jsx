import React, { useState } from 'react';
import './LiveInterface.css'; 

// 🔴 YOUR IMAGE PATHS
const STICKER_CAT = "/cat.png"; 
const STICKER_FESTING = "/Moneyyy.png";
const STICKER_PAY = "/cash.png";
const STICKER_PUZZLE = "/youcompleteme.png";
const STICKER_CUTIE = "/cutie.png";

const PaymentModal = ({ onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess(); 
    }, 2000); 
  };

  return (
    <div style={{
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        background: 'rgba(255, 255, 255, 0.2)', 
        backdropFilter: 'blur(5px)',
        zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      
      {/* THE CARD CONTAINER */}
      <div style={{
          background: '#fae1f4', 
          border: '4px solid black',
          borderRadius: '35px',
          width: '550px', 
          maxWidth: '90%',
          height: '600px', // Slightly taller to fit the new note comfortably
          position: 'relative',
          boxShadow: '15px 15px 0px black', 
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '2.5rem',
          boxSizing: 'border-box'
      }}>

        {/* 1. HEADER */}
        <div style={{
            textAlign: 'center', 
            marginBottom: '30px', 
            fontFamily: "'VT323', monospace", 
            zIndex: 10
        }}>
            {/* TOP LINE */}
            <div style={{
                fontSize: '3.5rem', 
                lineHeight: '1', 
                fontWeight: 'bold',
                letterSpacing: '2px',
                textTransform: 'uppercase'
            }}>
                BADDIE'S DON'T
            </div>
            
            {/* BOTTOM LINE (Black Box) */}
            <div style={{
                background: 'black',
                color: 'white',
                fontSize: '3.5rem',
                lineHeight: '1',
                padding: '5px 15px',
                transform: 'rotate(-2deg)', 
                display: 'inline-block',
                marginTop: '5px',
                fontWeight: 'bold',
                letterSpacing: '2px'
            }}>
                DATE BROKE
            </div>
        </div>

        {/* 2. STICKER COLLAGE (Relative Container) */}
        <div style={{flex: 1, width: '100%', position: 'relative'}}>
            
            {/* "Money Festing" - Center Top */}
            <div style={{
                position: 'absolute', 
                top: '-70px', 
                left: '50%', 
                transform: 'translateX(-50%) rotate(-5deg)',
                width: '240px',
                zIndex: 5
            }}>
                <img src={STICKER_FESTING} alt="money festing" style={{width: '100%', display:'block'}} />
            </div>

            {/* "We Accept Cash" - Left */}
            <div style={{
                position: 'absolute', 
                top: '50px', 
                left: '-10px', 
                transform: 'rotate(-10deg)',
                width: '160px',
                zIndex: 4
            }}>
                <img src={STICKER_PAY} alt="we accept" style={{width: '100%', display:'block'}} />
            </div>

            {/* Cat with Gun - Right */}
            <div style={{
                position: 'absolute', 
                top: '-40px', 
                right: '0px', 
                transform: 'rotate(8deg)',
                width: '130px',
                zIndex: 5
            }}>
                 <img src={STICKER_CAT} alt="cat" style={{width: '100%', display:'block'}} />
            </div>

            {/* Puzzle Piece - Bottom Right (Under Cat) */}
            <div style={{
                position: 'absolute', 
                top: '130px',
                bottom: '0px', 
                right: '25px', 
                transform: 'rotate(5deg)',
                width: '120px',
                zIndex: 6
            }}>
                 <img src={STICKER_PUZZLE} alt="puzzle" style={{width: '100%', display:'block'}} />
            </div>
            {/* cutie image - centre (Under Cat) */}
            <div style={{
                position: 'absolute', 
                top: '30px',
                bottom: '0px', 
                right: '175px', 
                transform: 'rotate(5deg)',
                width: '120px',
                zIndex: 6
            }}>
                 <img src={STICKER_CUTIE} alt="cutie" style={{width: '100%', display:'block'}} />
            </div>

        </div>

        {/* 🔴 THE NOTE: Placed right above the button */}
        <div style={{
            fontFamily: "'VT323', monospace",
            fontSize: '1.4rem',
            color: '#333', // Dark grey for readability
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '10px', // Space between text and button
            zIndex: 20
        }}>
            (🚫 You have used all your free daily quota.)
        </div>

        {/* 3. BUTTON */}
        <button 
           onClick={handlePayment}
           disabled={loading}
           style={{
               background: loading ? '#ddd' : '#fae1f4',
               border: '3px solid black',
               borderRadius: '15px',
               padding: '15px 0', 
               width: '100%',
               fontFamily: "'VT323', monospace",
               fontSize: '1.8rem',
               cursor: loading ? 'wait' : 'pointer',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               gap: '10px',
               // Removed marginTop: 'auto' so it hugs the text above it
               boxShadow: '6px 6px 0px black',
               zIndex: 20
           }}
        >
           {loading ? "Processing..." : (
               <>
                 <span style={{letterSpacing: '1px'}}>Pay now for more baddie's</span>
                 <span style={{fontSize:'1.5rem'}}>♡</span>
               </>
           )}
        </button>

        {/* Hidden Close Area (Top Right Corner) */}
        <div onClick={onClose} style={{position:'absolute', top:0, right:0, width:'60px', height:'60px', cursor:'pointer', zIndex:50}} />

      </div>
    </div>
  );
};

export default PaymentModal;