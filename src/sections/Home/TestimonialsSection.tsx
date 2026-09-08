import React from 'react';
import { testimonials } from '../../data/testimonials';
import styles from './TestimonialsSection.module.css';
import { Star } from 'lucide-react';

const TestimonialsSection = () => {
  return (
    <section className={`section-padding ${styles.testSection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>WHAT OUR MEMBERS SAY</h2>
        </div>

        <div className={styles.carousel}>
          {testimonials.map((test, idx) => (
            <div key={test.id} className={`scroll-reveal ${styles.card}`} style={{ animationDelay: `${idx * 0.15}s` }}>
              <div className={styles.stars}>
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <p className={styles.text}>"{test.text}"</p>
              
              <div className={styles.author}>
                <img src={test.image} alt={test.name} className={styles.authorImg} />
                <h4 className={styles.authorName}>{test.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
