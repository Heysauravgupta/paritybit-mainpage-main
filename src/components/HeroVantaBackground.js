import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import NET from 'vanta/dist/vanta.net.min';
import './HeroVantaBackground.css';

const HeroVantaBackground = () => {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    if (!vantaEffect && vantaRef.current) {
      // Detect if device is mobile for performance optimization
      const isMobile = window.innerWidth <= 768;
      
      setVantaEffect(
        NET({
          el: vantaRef.current,
          THREE: THREE,
          mouseControls: !isMobile,
          touchControls: false,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          scale: isMobile ? 0.6 : 0.8,
          scaleMobile: 0.5,
          color: 0x7c3aed,
          backgroundColor: 0x0a0a0a,
          points: isMobile ? 6.0 : 8.0,
          maxDistance: isMobile ? 15.0 : 20.0,
          spacing: isMobile ? 25.0 : 22.0,
          showDots: true,
          lineOpacity: 0.15,
          backgroundAlpha: 0.0
        })
      );
    }
    
    return () => {
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [vantaEffect]);

  return (
    <div ref={vantaRef} className="hero-vanta-background">
      {/* Fallback gradient background while Vanta loads */}
      <div className="hero-vanta-fallback" />
    </div>
  );
};

export default HeroVantaBackground; 