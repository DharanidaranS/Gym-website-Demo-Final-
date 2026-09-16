import React, { useEffect, useState, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Hero.module.css';
import Button from '../../components/Button';
import logo from '../../assets/logo.png';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const Hero = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions = useMemo(() => ({
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab",
        },
      },
      modes: {
        grab: {
          distance: 200,
          links: {
            opacity: 0.8,
            color: "#20c978",
          },
        },
      },
    },
    particles: {
      color: {
        value: "#20c978",
      },
      links: {
        color: "#149650",
        distance: 150,
        enable: true,
        opacity: 0.4,
        width: 1.5,
      },
      move: {
        direction: "none" as const,
        enable: true,
        outModes: {
          default: "bounce" as const,
        },
        random: false,
        speed: 1.2,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 120,
      },
      opacity: {
        value: 0.6,
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  }), []);

  return (
    <section className={styles.hero}>
      {init && (
        <Particles
          id="tsparticles"
          options={particlesOptions}
          className={styles.particlesContainer}
        />
      )}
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
