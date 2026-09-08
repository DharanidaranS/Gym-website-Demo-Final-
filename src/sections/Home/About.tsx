import React from 'react';
import { CheckCircle } from 'lucide-react';
import styles from './About.module.css';
import Button from '../../components/Button';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png';

const About = () => {
  const features = [
    'Certified Trainers',
    'Modern Equipment',
    'Personalized Guidance',
    'Results-Oriented Training'
  ];

  return (
    <section className={`section-padding ${styles.aboutSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={`scroll-reveal ${styles.imageGrid}`}>
          <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1470&auto=format&fit=crop" alt="Gym Workout" className={styles.img1} />
          <img src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1470&auto=format&fit=crop" alt="Gym Equipment" className={styles.img2} />
        </div>
        
        <div className={`scroll-reveal ${styles.content}`}>
          <h4 className={styles.subtitle}>About <img src={logo} alt="VYBE" className={styles.inlineLogo} /></h4>
          <h2 className={styles.title}>MORE THAN A GYM. <br/> <span className={styles.highlight}>IT'S A VYBE</span></h2>
          <p className={styles.description}>
            VYBE Fitness Centre is a premium fitness destination built for people who want more than just a workout — they want a lifestyle shift. VYBE creates a complete gym environment designed around strength, health, confidence and consistency.
          </p>
          
          <ul className={styles.featureList}>
            {features.map((feature, idx) => (
              <li key={idx}><CheckCircle size={20} className={styles.icon} /> {feature}</li>
            ))}
          </ul>
          
          <NavLink to="/about">
            <Button variant="primary">LEARN MORE</Button>
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default About;
