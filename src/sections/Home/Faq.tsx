import React, { useState } from 'react';
import { faqs } from '../../data/faqs';
import styles from './Faq.module.css';
import { ChevronDown } from 'lucide-react';

const Faq = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section className={`section-padding ${styles.faqSection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>FREQUENTLY ASKED QUESTIONS</h2>
        </div>

        <div className={styles.accordion}>
          {faqs.map((faq, idx) => (
            <div 
              key={faq.id} 
              className={`scroll-reveal ${styles.item} ${openId === faq.id ? styles.open : ''}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <button 
                className={styles.question} 
                onClick={() => toggleAccordion(faq.id)}
                aria-expanded={openId === faq.id}
              >
                <span>{faq.question}</span>
                <ChevronDown className={styles.icon} size={24} />
              </button>
              <div 
                className={styles.answerWrapper}
                style={{ maxHeight: openId === faq.id ? '200px' : '0' }}
              >
                <div className={styles.answer}>
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
