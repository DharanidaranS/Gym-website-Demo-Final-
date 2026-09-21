import { Instagram, Twitter } from '../../components/Icons';
import { trainers } from '../../data/trainers';
import styles from './TrainersSection.module.css';

const TrainersSection = () => {
  return (
    <section className={`section-padding ${styles.trainersSection}`}>
      <div className={`container`}>
        <div className={`scroll-reveal ${styles.header}`}>
          <h2 className={styles.title}>MEET YOUR COACHES</h2>
          <p className={styles.subtitle}>Expert guidance to push your limits.</p>
        </div>

        <div className={styles.grid}>
          {trainers.map((trainer, idx) => (
            <div key={trainer.id} className={`scroll-reveal ${styles.card}`} style={{ animationDelay: `${idx * 0.15}s` }}>
              <div className={styles.imageWrapper}>
                <img src={trainer.image} alt={trainer.name} className={styles.image} style={trainer.id === 4 ? { objectPosition: 'top' } : undefined} />
                <div className={styles.overlay}>
                  <a href={trainer.instagram} className={styles.socialLink} aria-label="Instagram">
                    <Instagram size={24} />
                  </a>
                </div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.name}>{trainer.name}</h3>
                <p className={styles.position}>{trainer.position}</p>
                <div className={styles.divider}></div>
                <div className={styles.details}>
                  <span><strong>Spec:</strong> {trainer.specialization}</span>
                  <span><strong>Exp:</strong> {trainer.experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
