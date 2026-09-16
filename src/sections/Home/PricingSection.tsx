import React from 'react';
import { Check } from 'lucide-react';
import { pricing } from '../../data/pricing';
import Button from '../../components/Button';
import styles from './PricingSection.module.css';
import { motion, type Variants } from 'framer-motion';

const PricingSection = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 20 } 
    }
  };

  const featureVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: "spring", stiffness: 200, damping: 20 } 
    }
  };

  return (
    <section className={`section-padding ${styles.pricingSection}`}>
        <div className={styles.overlay}></div>
      <div className={`container`} style={{ position: 'relative', zIndex: 1 }}>
        <motion.div 
          className={styles.header}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={headerVariants}
        >
          <h2 className={styles.title}>CHOOSE YOUR PLAN</h2>
          <p className={styles.subtitle}>No hidden fees. Just real results.</p>
        </motion.div>

        <motion.div 
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          {pricing.map((plan) => (
            <motion.div 
              key={plan.id} 
              className={`${styles.card} ${plan.popular ? styles.popular : ''}`}
              variants={cardVariants}
              whileHover={{ 
                y: -15,
                scale: plan.popular ? 1.07 : 1.02,
                boxShadow: "0 25px 50px rgba(32, 201, 120, 0.15)",
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
            >
              {plan.popular && (
                <motion.div 
                  className={styles.badge}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 400, damping: 10 }}
                >
                  POPULAR
                </motion.div>
              )}
              
              <h3 className={styles.name}>{plan.name}</h3>
              <motion.div 
                className={styles.priceContainer}
                whileHover={{ scale: 1.1, color: "var(--green-light)" }}
              >
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </motion.div>
              <p className={styles.desc}>{plan.description}</p>
              
              <motion.ul 
                className={styles.features}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } }
                }}
              >
                {plan.features.map((feature, i) => (
                  <motion.li key={i} variants={featureVariants}>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Check size={18} className={styles.icon} />
                    </motion.div>
                    {feature}
                  </motion.li>
                ))}
              </motion.ul>
              
              <div className={styles.btnWrapper}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant={plan.popular ? 'primary' : 'outline'} className={styles.fullBtn}>
                    {plan.ctaText}
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default PricingSection;
