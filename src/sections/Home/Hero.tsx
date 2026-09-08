import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Hero.module.css';
import Button from '../../components/Button';
import logo from '../../assets/logo.png';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <div className={`scroll-reveal ${styles.trustLine}`}>
          Premium Fitness &bull; Expert Coaching &bull; Real Results
        </div>
        <h1 className={`scroll-reveal ${styles.title}`}>
          <div className={styles.wordRow}>
            <span className={styles.wordDumbbell}>BUILD</span>
            <span className={styles.wordBand}>YOUR</span>
            <span className={styles.wordKettlebell}>BODY.</span>
          </div>
          <div className={`${styles.wordRow} ${styles.highlight}`}>
            <span className={styles.wordPullup}>ELEVATE</span>
            <span className={styles.wordJump}>YOUR</span>
            <span className={styles.wordDrop}>VYBE</span>
          </div>
        </h1>
        <p className={`scroll-reveal ${styles.subtitle}`}>
          Train harder. Move better. Live stronger.
        </p>
        <div className={`scroll-reveal ${styles.ctas}`}>
          <NavLink to="/join">
            <Button variant="primary">START YOUR JOURNEY</Button>
          </NavLink>
          <NavLink to="/programs">
            <Button variant="outline">EXPLORE PROGRAMS</Button>
          </NavLink>
        </div>
      </div>
      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}></div>
        <p>Scroll to explore</p>
      </div>
    </section>
  );
};

export default Hero;
