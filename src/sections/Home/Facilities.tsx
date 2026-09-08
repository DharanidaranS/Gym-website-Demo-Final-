import React from 'react';
import styles from './Facilities.module.css';

const Facilities = () => {
  const facilities = [
    { name: 'Strength Area', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop', size: 'large' },
    { name: 'Cardio Zone', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop', size: 'small' },
    { name: 'Free Weights', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop', size: 'small' },
    { name: 'Functional Training', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop', size: 'large' },
    { name: 'Changing Area', img: 'https://images.unsplash.com/photo-1584464457692-6d47ab4a3a60?q=80&w=800&auto=format&fit=crop', size: 'small' },
    { name: 'Reception', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop', size: 'small' }
  ];

  return (
    <section className={`section-padding ${styles.facilitiesSection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>OUR FACILITIES</h2>
          <p className={styles.subtitle}>Everything you need to succeed.</p>
        </div>

        <div className={styles.masonryGrid}>
          {facilities.map((fac, idx) => (
            <div key={idx} className={`scroll-reveal ${styles.gridItem} ${styles[fac.size]}`}>
              <img src={fac.img} alt={fac.name} />
              <div className={styles.overlay}>
                <h3>{fac.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facilities;
