import React from 'react';
import { CheckCircle } from 'lucide-react';
import styles from './About.module.css';
import Button from '../../components/Button';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { motion, type Variants } from 'framer-motion';

const About = () => {
  const features = [
    'Certified Trainers',
    'Modern Equipment',
    'Personalized Guidance',
    'Results-Oriented Training'
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const imageGridVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const imageItemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 40 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20, duration: 1.2 } }
  };

  return (
    <section className={`section-padding ${styles.aboutSection}`}>
      <div className={`container ${styles.container}`}>
        <motion.div
          className={styles.imageGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={imageGridVariants}
        >
          <motion.img
            variants={imageItemVariants}
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1470&auto=format&fit=crop"
            alt="Gym Workout"
            className={styles.img1}
            whileHover={{
              scale: 1.05,
              rotate: -2,
              boxShadow: "0px 30px 60px rgba(32, 201, 120, 0.3)",
              filter: "brightness(1.1) contrast(1.1)",
              zIndex: 10
            }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
          <motion.img
            variants={imageItemVariants}
            src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1470&auto=format&fit=crop"
            alt="Gym Equipment"
            className={styles.img2}
            whileHover={{
              scale: 1.05,
              rotate: 2,
              boxShadow: "0px 30px 60px rgba(32, 201, 120, 0.3)",
              filter: "brightness(1.1) contrast(1.1)",
              zIndex: 10
            }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
          <motion.img
            variants={imageItemVariants}
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop"
            alt="Gym Motivation"
            className={styles.img3}
            whileHover={{
              scale: 1.05,
              rotate: -2,
              boxShadow: "0px 30px 60px rgba(32, 201, 120, 0.3)",
              filter: "brightness(1.1) contrast(1.1)",
              zIndex: 10
            }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
          <motion.img
            variants={imageItemVariants}
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop"
            alt="Cardio Equipment"
            className={styles.img4}
            whileHover={{
              scale: 1.05,
              rotate: 2,
              boxShadow: "0px 30px 60px rgba(32, 201, 120, 0.3)",
              filter: "brightness(1.1) contrast(1.1)",
              zIndex: 10
            }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
        </motion.div>

        <motion.div
          className={styles.content}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          <motion.h4 variants={itemVariants} className={styles.subtitle}>About <img src={logo} alt="VYBE" className={styles.inlineLogo} /></motion.h4>
          <motion.h2 variants={itemVariants} className={styles.title}>MORE THAN A GYM. <br /> <span className={styles.highlight}>IT'S A VYBE</span></motion.h2>
          <motion.p variants={itemVariants} className={styles.description}>
            VYBE Fitness Centre is a premium fitness destination built for people who want more than just a workout — they want a lifestyle shift. VYBE creates a complete gym environment designed around strength, health, confidence and consistency.
          </motion.p>

          <motion.ul className={styles.featureList} variants={containerVariants}>
            {features.map((feature, idx) => (
              <motion.li key={idx} variants={itemVariants}>
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.2, color: 'var(--green-main)' }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <CheckCircle size={20} className={styles.icon} />
                </motion.div>
                {feature}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={itemVariants}>
            <NavLink to="/about">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="primary">LEARN MORE</Button>
              </motion.div>
            </NavLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
