import React from 'react';
import styles from './WhyVybe.module.css';

const WhyVybe = () => {
  const features = [
    { num: '01', title: 'Certified Trainers', desc: 'Expert guidance to ensure correct form and maximum results.' },
    { num: '02', title: 'Premium Equipment', desc: 'Top-of-the-line machines and free weights for all training styles.' },
    { num: '03', title: 'Personalized Workouts', desc: 'Tailored programs designed specifically for your body and goals.' },
    { num: '04', title: 'Real Transformations', desc: 'Proven results backed by consistent tracking and support.' },
    { num: '05', title: 'Supportive Community', desc: 'A positive environment that celebrates progress and effort.' },
    { num: '06', title: 'Flexible Programs', desc: 'Memberships and schedules that fit your busy lifestyle.' }
  ];

  return (
    <section className={`section-padding ${styles.whySection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>WHY CHOOSE VYBE</h2>
        </div>
        
        <div className={styles.grid}>
          {features.map((feature, idx) => (
            <div key={idx} className={`scroll-reveal ${styles.card}`} style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className={styles.number}>{feature.num}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyVybe;
