import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Instagram } from '../components/Icons';
import styles from './Header.module.css';
import logo from '../assets/logo.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLogoAnimating, setIsLogoAnimating] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoHover = () => {
    if (!isLogoAnimating) {
      setIsLogoAnimating(true);
      setTimeout(() => setIsLogoAnimating(false), 5000); // 5 seconds shatter, 3 icons, and gather animation
    }
  };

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
        <NavLink 
          to="/" 
          className={`${styles.logo} ${isLogoAnimating ? styles.isAnimating : ''}`}
          onMouseEnter={handleLogoHover}
        >
          <div className={styles.shatterContainer}>
            <div className={`${styles.shard} ${styles.shard1}`}></div>
            <div className={`${styles.shard} ${styles.shard2}`}></div>
            <div className={`${styles.shard} ${styles.shard3}`}></div>
            <div className={`${styles.shard} ${styles.shard4}`}></div>
            <div className={`${styles.shard} ${styles.shard5}`}></div>
            <div className={`${styles.shard} ${styles.shard6}`}></div>
            <div className={`${styles.shard} ${styles.shard7}`}></div>
            <div className={`${styles.shard} ${styles.shard8}`}></div>
            <div className={`${styles.shard} ${styles.shard9}`}></div>
            <div className={`${styles.shard} ${styles.shard10}`}></div>
            <div className={`${styles.shard} ${styles.shard11}`}></div>
          </div>
          <div className={styles.iconWrapper}>
            <div className={styles.iconDance}></div>
            <div className={styles.iconGym}></div>
            <div className={styles.iconZumba}></div>
          </div>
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
