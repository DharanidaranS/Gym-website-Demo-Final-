import React, { useState } from 'react';
import styles from './Experience.module.css';
import { motion, type Variants, AnimatePresence } from 'framer-motion';

const Experience = () => {
  const tags = [
    {
      label: 'Premium Equipment',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop'
    },
    {
      label: 'Spacious Training Floor',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop'
    },
    {
      label: 'Expert Guidance',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop'
    },
    {
      label: 'Clean & Comfortable Environment',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1470&auto=format&fit=crop'
    }
  ];

  const [activeImage, setActiveImage] = useState(tags[0].image);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const galleryVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const tagVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
  };

  const words = "THE VYBE EXPERIENCE".split(" ");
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

  return (
    <section className={`section-padding ${styles.experienceSection}`}>
      <div className={`container ${styles.container}`}>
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
          <motion.p variants={headerVariants} className={styles.subtitle}>Train in an environment designed for ultimate performance.</motion.p>
        </motion.div>

        <motion.div
          className={styles.gallery}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={galleryVariants}
        >
          <div className={styles.imageContainer} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', marginBottom: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.6)' }}>
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                variants={imageVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 1.05, filter: "brightness(0.5)", transition: { duration: 0.4 } }}
                src={activeImage}
                alt="Gym Overview"
                className={styles.mainImg}
                whileHover={{
                  scale: 1.05,
                  filter: "brightness(1.15) contrast(1.1)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            </AnimatePresence>
          </div>
          <motion.div className={styles.tagsContainer} variants={containerVariants}>
            {tags.map((tag, idx) => (
              <motion.span
                key={idx}
                className={`${styles.tag} ${activeImage === tag.image ? styles.activeTag : ''}`}
                variants={tagVariants}
                onClick={() => setActiveImage(tag.image)}
                style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
                whileHover={{
                  scale: 1.05,
                  y: -4,
                  boxShadow: '0 12px 24px rgba(32, 201, 120, 0.25)',
                  borderColor: 'rgba(32, 201, 120, 0.6)',
                  transition: { type: "spring", stiffness: 300, damping: 15 }
                }}
                whileTap={{ scale: 0.96, y: 0 }}
              >
                {tag.label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

