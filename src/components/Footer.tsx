import React from 'react';
import { NavLink } from 'react-router-dom';
import { MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import { Instagram } from './Icons';
import styles from './Footer.module.css';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          
          <div className={styles.brandInfo}>
            <img src={logo} alt="VYBE Fitness Centre" className={styles.logo} />
            <p className={styles.description}>
              VYBE Fitness Centre is a premium fitness destination built for people who want more than just a workout — they want a lifestyle shift. VYBE creates a complete gym environment designed around strength, health, confidence and consistency.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="Instagram"><Instagram size={24} /></a>
              <a href="#" aria-label="WhatsApp"><MessageCircle size={24} /></a>
            </div>
          </div>

          <div className={styles.links}>
            <h4 className={styles.heading}>Quick Links</h4>
            <nav>
              <NavLink to="/">Home</NavLink>
              <NavLink to="/about">About</NavLink>
              <NavLink to="/programs">Programs</NavLink>
              <NavLink to="/pricing">Pricing</NavLink>
              <NavLink to="/trainers">Trainers</NavLink>
              <NavLink to="/contact">Contact</NavLink>
            </nav>
          </div>

          <div className={styles.contact}>
            <h4 className={styles.heading}>Contact Us</h4>
            <ul>
              <li><MapPin size={18} /> 123 Fitness Avenue, Iron District</li>
              <li><Phone size={18} /> +1 (555) 123-4567</li>
              <li><Mail size={18} /> info@vybefitness.com</li>
            </ul>
          </div>

          <div className={styles.hours}>
            <h4 className={styles.heading}>Opening Hours</h4>
            <ul>
              <li><strong>Mon - Sat:</strong> 5:30 AM – 10:00 PM</li>
              <li><strong>Sun:</strong> Holiday</li>
            </ul>
          </div>

        </div>

        <div className={styles.bottom}>
          <p>© 2026 VYBE Fitness Centre. All rights reserved.</p>
          <p className={styles.tagline}>Built for strength. Built for VYBE. 💪</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
