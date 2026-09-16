import React from 'react';
import { NavLink } from 'react-router-dom';
import { Dumbbell, User, Flame, Activity, Heart, Zap } from 'lucide-react';
import { programs } from '../../data/programs';
import styles from './ProgramsSection.module.css';
import { motion, type Variants } from 'framer-motion';

const iconMap: { [key: string]: React.ElementType } = {
  Dumbbell, User, Flame, Activity, Heart, Zap
};

const ProgramsSection = () => {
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

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

  return (
    <section className={`section-padding ${styles.programsSection}`}>
      <div className={`container`}>
        <motion.div 
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
        >
          <h4 className={styles.subtitle}>Our Programs</h4>
          <h2 className={styles.title}>TRAIN YOUR WAY</h2>
        </motion.div>

        <motion.div 
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {programs.map((prog) => {
            const IconComponent = iconMap[prog.icon] || Dumbbell;
            
            return (
              <motion.div 
                key={prog.id} 
                className={styles.card}
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 25px 50px rgba(32, 201, 120, 0.15)",
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
              >
                <motion.div 
                  className={styles.imageWrapper}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <img src={prog.image} alt={prog.title} className={styles.image} />
                  <div className={styles.overlay}></div>
                </motion.div>
                <div className={styles.content}>
                  <motion.div 
                    className={styles.iconWrapper}
                    whileHover={{ rotate: 360, scale: 1.1, backgroundColor: "var(--green-main)", color: "var(--bg-dark)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <IconComponent size={28} />
                  </motion.div>
                  <h3 className={styles.cardTitle}>{prog.title}</h3>
                  <p className={styles.cardDesc}>{prog.description}</p>
                  <NavLink to={`/programs`} className={styles.exploreBtn}>
                    <motion.div whileHover={{ x: 5 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      Explore <span>&rarr;</span>
                    </motion.div>
                  </NavLink>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;
