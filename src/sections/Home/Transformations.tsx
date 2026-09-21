import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import styles from './Transformations.module.css';

const Transformations = () => {
  const transformations = [
    {
      id: 1,
      name: 'Mohan RajaManikam',
      type: 'Fat → Fit',
      weightLoss: '-14 kg',
      duration: '3 months',
      imageBefore: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop',
      imageAfter: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Vignesh Kumar',
      type: 'Fat → Fit',
      weightLoss: '-9 kg',
      duration: '2 months',
      imageBefore: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=800&auto=format&fit=crop',
      imageAfter: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'RAJESH',
      type: 'Fat -> Muscle',
      weightLoss: '-12 kg',
      duration: '4 months',
      imageBefore: '/images/before.jpg',
      imageAfter: '/images/after.jpg'
    },
    {
      id: 5,
      name: 'Dharanidaran',
      type: 'Lean -> Muscular',
      weightLoss: '+10 kg',
      duration: '6 months',
      imageBefore: '/images/dharanidaran_before.jpg',
      imageAfter: '/images/dharanidaran_after.jpg'
    },
    {
      id: 6,
      name: 'David Chen',
      type: 'Lean Muscle',
      weightLoss: '+8 kg',
      duration: '4 months',
      imageBefore: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=800&auto=format&fit=crop',
      imageAfter: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const words = "TRANSFORMATIONS".split(" ");

  const titleContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.9, filter: "blur(2px)" },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 150, damping: 15 }
    }
  };

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className={`section-padding ${styles.transformationsSection}`}>
      <div className={`container`}>
        <div className={styles.header}>
          <span className={styles.subtitle}>REAL RESULTS</span>
          <h2 className={styles.title}>TRANSFORMATIONS</h2>
        </div>
      </div>

      <div className={styles.scrollContainerWrapper}>
        <div
          className={`${styles.scrollTrack} ${isHovered ? styles.paused : ''}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
        >
          {[...transformations, ...transformations].map((item, idx) => (
            <div key={`${item.id}-${idx}`} className={styles.card}>
              <div className={styles.imageSplit}>
                <div className={styles.imgContainer}>
                  <img src={item.imageBefore} alt={`${item.name} Before`} />
                  <span className={styles.badgeBefore}>BEFORE</span>
                </div>
                <div className={styles.imgContainer}>
                  <img src={item.imageAfter} alt={`${item.name} After`} />
                  <span className={styles.badgeAfter}>AFTER</span>
                </div>
              </div>
              <div className={styles.content}>
                <div className={styles.rowTop}>
                  <h3 className={styles.name}>{item.name}</h3>
                  <span className={styles.weightLoss}>{item.weightLoss}</span>
                </div>
                <div className={styles.rowBottom}>
                  <span className={styles.type}>{item.type}</span>
                  <span className={styles.duration}>{item.duration}</span>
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
