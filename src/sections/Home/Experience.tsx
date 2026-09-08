import React from 'react';
import styles from './Experience.module.css';

const Experience = () => {
  const tags = [
    'Premium Equipment',
    'Spacious Training Floor',
    'Expert Guidance',
    'Clean & Comfortable Environment'
  ];

  return (
    <section className={`section-padding ${styles.experienceSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>THE VYBE EXPERIENCE</h2>
          <p className={styles.subtitle}>Train in an environment designed for ultimate performance.</p>
        </div>

        <div className={`scroll-reveal ${styles.gallery}`}>
          <img src="https://images.unsplash.com/photo-1593079831268-3381b0c1239b?q=80&w=1469&auto=format&fit=crop" alt="Gym Overview" className={styles.mainImg} />
          <div className={styles.tagsContainer}>
            {tags.map((tag, idx) => (
              <span key={idx} className={styles.tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
