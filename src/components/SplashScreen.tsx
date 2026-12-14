import React, { useEffect, useState } from 'react';
import { BarChart3 } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [logoScale, setLogoScale] = useState(0);
  const [textOpacity, setTextOpacity] = useState(0);
  const [progressWidth, setProgressWidth] = useState(0);

  useEffect(() => {
    // Logo animation sequence
    const logoTimer = setTimeout(() => setLogoScale(1), 200);
    const textTimer = setTimeout(() => setTextOpacity(1), 800);
    
    // Progress bar animation
    const progressTimer = setTimeout(() => {
      setProgressWidth(100);
    }, 1000);

    // Hide splash screen after 4 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // Wait for fade out animation
    }, 4000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(textTimer);
      clearTimeout(progressTimer);
      clearTimeout(hideTimer);
    };
  }, [onComplete]);

  return (
    <main className="startup" data-visible={isVisible}>
      <div className="startup-sheet">
        <div className="startup-masthead">
          <span className="brand-mark startup-mark" style={{ transform: `scale(${logoScale})` }} aria-hidden="true">
            <BarChart3 size={28} />
          </span>
          <div className="startup-title" style={{ opacity: textOpacity }}>
            <h1>Internlog</h1>
            <p>Your Professional Journey</p>
          </div>
        </div>
        <div className="startup-track" aria-hidden="true">
          <span style={{ width: `${progressWidth}%` }} />
        </div>
        <p role="status" className="startup-status">Loading your career dashboard...</p>
      </div>
    </main>
  );
};

export default SplashScreen;
