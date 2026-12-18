import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Instagram } from '../components/Icons';
import styles from './Header.module.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Transformations', path: '/transformations' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo} aria-label="VYBE Fitness Studio Home">
          <svg
            className={styles.brandMark}
            viewBox="0 0 148 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="VYBE"
          >
            <defs>
              <filter id="vybeInnerShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feOffset dx="2" dy="2.5" />
                <feGaussianBlur stdDeviation="1.8" result="offset-blur" />
                <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
                <feFlood floodColor="#3B0408" floodOpacity="0.85" result="color" />
                <feComposite operator="in" in="color" in2="inverse" result="shadow" />
                <feComposite operator="over" in="shadow" in2="SourceGraphic" />
              </filter>
            </defs>

            {/* V */}
            <path
              d="M2 4H12.5L19 32L25.5 4H36L24.5 48H13.5L2 4Z"
              fill="#FFFFFF"
            />

            {/* Y (Red Accent with Recessed Inner Depth) */}
            <path
              d="M40 4H51L57 19.5L63 4H74L62.5 29V48H51.5V29L40 4Z"
              fill="#E11D2E"
              filter="url(#vybeInnerShadow)"
            />

            {/* B */}
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M79 4H99C107.5 4 110.5 8.5 110.5 15C110.5 20.5 108 23.5 104 25C109 26.5 111.5 30 111.5 36.5C111.5 43.5 107.5 48 99 48H79V4ZM89.5 12.5V20.8H96.5C99.5 20.8 100.5 19 100.5 16.5C100.5 14 99.5 12.5 96.5 12.5H89.5ZM89.5 29.2V39.5H97C100.2 39.5 101.5 37.8 101.5 34.5C101.5 31.2 100.5 29.2 97 29.2H89.5Z"
              fill="#FFFFFF"
            />

            {/* E */}
            <path
              d="M117 4H146V13.5H128V21.2H143.5V30.2H128V38.5H146V48H117V4Z"
              fill="#FFFFFF"
            />
          </svg>
          <span className={styles.brandSub}>FITNESS STUDIO</span>
        </NavLink>

        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className={styles.rightSection}>
          <div className={styles.socials}>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="WhatsApp"><MessageCircle size={20} /></a>
          </div>
          <NavLink to="/join" className={styles.joinBtn}>JOIN NOW</NavLink>
          <button
            className={styles.hamburger}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ''}`}>
        <nav className={styles.mobileNav}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.active}` : styles.mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
          <NavLink to="/join" className={styles.mobileJoinBtn} onClick={() => setMobileMenuOpen(false)}>
            JOIN NOW
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
