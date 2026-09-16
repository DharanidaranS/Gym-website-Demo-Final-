import React, { useState } from 'react';
import { gallery } from '../../data/gallery';
import styles from './GallerySection.module.css';
import { Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GallerySection = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const categories = ['All', 'Strength', 'Cardio', 'Functional', 'Events', 'Members'];

  const filteredGallery = filter === 'All' 
    ? gallery 
    : gallery.filter(item => item.category === filter);

  return (
    <section className={`section-padding ${styles.gallerySection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>INSIDE VYBE</h2>
          
          <div className={styles.filters}>
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`${styles.filterBtn} ${filter === cat ? styles.active : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.div 
                key={item.id} 
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className={styles.galleryItem}
                onClick={() => setLightboxImg(item.image)}
              >
                <img src={item.image} alt={item.title} />
                <div className={styles.overlay}>
                  <Maximize2 size={32} className={styles.icon} />
                  <p>{item.title}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={styles.lightbox} 
            onClick={() => setLightboxImg(null)}
          >
            <button className={styles.closeBtn} onClick={() => setLightboxImg(null)}>
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={lightboxImg} 
              alt="Enlarged" 
              onClick={(e) => e.stopPropagation()} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
