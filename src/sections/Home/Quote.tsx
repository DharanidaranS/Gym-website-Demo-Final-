import React from 'react';
import styles from './Quote.module.css';

const Quote = () => {
  return (
    <section className={styles.quoteSection}>
      <div className={`container ${styles.container}`}>
        <h2 className={`scroll-reveal ${styles.quoteText}`}>
          "THE PAIN YOU FEEL TODAY WILL BE THE STRENGTH YOU FEEL TOMORROW."
        </h2>
      </div>
    </section>
  );
};

export default Quote;
