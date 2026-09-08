import React, { useState } from 'react';
import { gallery } from '../../data/gallery';
import styles from './GallerySection.module.css';
import { Maximize2, X } from 'lucide-react';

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

        <div className={styles.grid}>
          {filteredGallery.map((item, idx) => (
            <div 
              key={item.id} 
              className={`scroll-reveal ${styles.galleryItem}`}
              style={{ animationDelay: `${(idx % 4) * 0.1}s` }}
              onClick={() => setLightboxImg(item.image)}
            >
              <img src={item.image} alt={item.title} />
              <div className={styles.overlay}>
                <Maximize2 size={32} className={styles.icon} />
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImg && (
        <div className={styles.lightbox} onClick={() => setLightboxImg(null)}>
          <button className={styles.closeBtn} onClick={() => setLightboxImg(null)}>
            <X size={32} />
          </button>
          <img src={lightboxImg} alt="Enlarged" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
