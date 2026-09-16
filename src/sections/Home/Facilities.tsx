import React from 'react';
import styles from './Facilities.module.css';
import { motion, type Variants } from 'framer-motion';

const Facilities = () => {
  const facilities = [
    { name: 'Strength Area', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop', size: 'large' },
    { name: 'Cardio Zone', img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop', size: 'small' },
    { name: 'Free Weights', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop', size: 'small' },
    { name: 'Functional Training', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop', size: 'large' },
    { name: 'Changing Area', img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop', size: 'small' },
    { name: 'Reception', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop', size: 'small' }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: -30, filter: 'blur(5px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: "easeOut" } }
  };

  const gridVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' },
    visible: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', transition: { type: "spring", stiffness: 120, damping: 20, mass: 0.8 } }
  };

  return (
    <section className={`section-padding ${styles.facilitiesSection}`}>
      <div className={`container`}>
        <motion.div 
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
        >
          <motion.h2 variants={headerVariants} className={styles.title}>OUR FACILITIES</motion.h2>
          <motion.p variants={headerVariants} className={styles.subtitle}>Everything you need to succeed.</motion.p>
        </motion.div>

        <motion.div 
          className={styles.masonryGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={gridVariants}
        >
          {facilities.map((fac, idx) => (
            <motion.div 
              key={idx} 
              className={`${styles.gridItem} ${styles[fac.size]}`}
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' },
                visible: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', transition: { type: "spring", stiffness: 120, damping: 20, mass: 0.8 } },
                hover: { scale: 1.05, y: -10, zIndex: 10, boxShadow: "0 25px 50px rgba(0,0,0,0.5)", transition: { type: "spring", stiffness: 400, damping: 25 } }
              }}
              whileHover="hover"
            >
              <motion.img 
                src={fac.img} 
                alt={fac.name} 
                whileHover={{ scale: 1.15, rotate: 2 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <div className={styles.overlay}>
                <h3>{fac.name}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Facilities;
