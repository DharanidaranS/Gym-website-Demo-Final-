import React from 'react';
import styles from './Transformations.module.css';

const Transformations = () => {
  const transformations = [
    {
      id: 1,
      name: 'Alex M.',
      goal: 'Muscle Building',
      result: '+15 lbs lean mass in 6 months',
      imageBefore: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=1200&auto=format&fit=crop',
      imageAfter: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Jessica R.',
      goal: 'Weight Loss',
      result: '-20 lbs in 4 months',
      imageBefore: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop',
      imageAfter: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1200&auto=format&fit=crop'
    }
  ];

  return (
    <section className={`section-padding ${styles.transformationsSection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>YOUR TRANSFORMATION STARTS HERE</h2>
          <p className={styles.subtitle}>Real people. Real effort. Real results.</p>
        </div>

        <div className={styles.grid}>
          {transformations.map((item, idx) => (
            <div key={item.id} className={`scroll-reveal ${styles.card}`} style={{ animationDelay: `${idx * 0.2}s` }}>
              <div className={styles.imageSplit}>
                <div className={styles.imgContainer}>
                  <img src={item.imageBefore} alt={`${item.name} Before`} />
                  <span className={styles.badge}>BEFORE</span>
                </div>
                <div className={styles.imgContainer}>
                  <img src={item.imageAfter} alt={`${item.name} After`} />
                  <span className={styles.badge}>AFTER</span>
                </div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.name}>{item.name}</h3>
                <div className={styles.details}>
                  <p><strong>Goal:</strong> {item.goal}</p>
                  <p className={styles.result}><strong>Result:</strong> {item.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Transformations;
