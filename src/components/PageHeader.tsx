import React from 'react';
import styles from './PageHeader.module.css';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  bgImage?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ 
  title, 
  subtitle, 
  bgImage = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop' 
}) => {
  const bgVariants: import('framer-motion').Variants = {
    hidden: { scale: 1.1 },
    visible: { 
      scale: 1, 
      transition: { duration: 1.5, ease: "easeOut" } 
    }
  };

  return (
    <div className={styles.pageHeader} style={{ position: 'relative', overflow: 'hidden' }}>
      <motion.div 
        className={styles.bgImage}
        initial="hidden"
        animate="visible"
        variants={bgVariants}
        style={{ 
          backgroundImage: `url(${bgImage})`,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -2
        }}
      />
      <div className={styles.overlay} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}></div>
      <div className={`container ${styles.content}`}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
