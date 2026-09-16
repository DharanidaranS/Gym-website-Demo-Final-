import React from 'react';
import styles from './WhyVybe.module.css';
import { motion, type Variants } from 'framer-motion';

const WhyVybe = () => {
  const features = [
    { num: '01', title: 'Certified Trainers', desc: 'Expert guidance to ensure correct form and maximum results.' },
    { num: '02', title: 'Premium Equipment', desc: 'Top-of-the-line machines and free weights for all training styles.' },
    { num: '03', title: 'Personalized Workouts', desc: 'Tailored programs designed specifically for your body and goals.' },
    { num: '04', title: 'Real Transformations', desc: 'Proven results backed by consistent tracking and support.' },
    { num: '05', title: 'Supportive Community', desc: 'A positive environment that celebrates progress and effort.' },
    { num: '06', title: 'Flexible Programs', desc: 'Memberships and schedules that fit your busy lifestyle.' }
  ];

  const words = "WHY CHOOSE VYBE".split(" ");

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const titleContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, rotateX: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateX: 0,
      backgroundColor: "var(--bg-darker)",
      borderTopColor: "transparent",
      y: 0,
      rotateY: 0,
      boxShadow: "0 0px 0px rgba(0,0,0,0)",
      transition: { type: "spring", stiffness: 100, damping: 15 }
    },
    hover: {
      backgroundColor: "var(--bg-darkest)",
      borderTopColor: "var(--green-main)",
      y: -15,
      scale: 1.05,
      rotateX: 5,
      rotateY: -5,
      boxShadow: "0 25px 50px -12px rgba(32, 201, 120, 0.15)",
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  const numberVariants: Variants = {
    hidden: { color: "rgba(32, 201, 120, 0.2)", scale: 1, x: 0 },
    visible: { color: "rgba(32, 201, 120, 0.2)", scale: 1, x: 0 },
    hover: {
      color: "var(--green-main)",
      scale: 1.3,
      x: 10,
      transition: { type: "spring", stiffness: 400, damping: 15 }
    }
  };

  const titleVariants: Variants = {
    hidden: { x: 0 },
    visible: { x: 0 },
    hover: {
      x: 5,
      transition: { type: "spring", stiffness: 300, damping: 15 }
    }
  };

  return (
    <section className={`section-padding ${styles.whySection}`}>
      <div className={`container`}>
        <motion.div 
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
        >
          <motion.h2 
            className={styles.title}
            variants={titleContainerVariants}
            style={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center" }}
          >
            {words.map((word, index) => (
              <motion.span 
                key={index} 
                variants={wordVariants}
                style={{ 
                  display: "inline-block", 
                  marginRight: index !== words.length - 1 ? "15px" : "0px",
                  color: "var(--text-light)",
                  cursor: "default"
                }}
                whileHover={{ 
                  color: "var(--green-main)", 
                  scale: 1.1,
                  y: -5,
                  transition: { type: "spring", stiffness: 500, damping: 10 }
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className={styles.card}
              variants={cardVariants}
              whileHover="hover"
            >
              <motion.div variants={numberVariants} className={styles.number}>{feature.num}</motion.div>
              <motion.h3 variants={titleVariants} className={styles.cardTitle}>{feature.title}</motion.h3>
              <p className={styles.cardDesc}>{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyVybe;
