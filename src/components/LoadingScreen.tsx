import React, { useEffect, useState } from 'react';
import styles from './LoadingScreen.module.css';
import logo from '../assets/logo.png';

const LoadingScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate a rapid digital loading counter
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        // Increase rapidly to hit 100 before the 2.5s timeout
        const increment = Math.floor(Math.random() * 8) + 2;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    // Fade out screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className={styles.loadingScreen}>
      {/* Background ambient light effects */}
      <div className={styles.ambientLight1}></div>
      <div className={styles.ambientLight2}></div>
      
      <div className={styles.content}>
        <div className={styles.logoWrapper}>
          {/* 3D High-Tech Orbital Rings */}
          <div className={styles.orbitalRing1}></div>
          <div className={styles.orbitalRing2}></div>
          <div className={styles.orbitalRing3}></div>
          
          <img src={logo} alt="Vybe Logo" className={styles.logo} />
          <div className={styles.glowRing}></div>
          <div className={styles.glowRingDelayed}></div>
        </div>
        
        <div className={styles.loaderContainer}>
          <div className={styles.loader}>
            <div className={styles.bar} style={{ width: `${progress}%` }}></div>
            <div className={styles.barGlow} style={{ width: `${progress}%` }}></div>
          </div>
          <div className={styles.progressText}>{progress}%</div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
